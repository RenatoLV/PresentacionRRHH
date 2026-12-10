import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

async function inlineCss(entryFile) {
  const raw = await fs.readFile(entryFile, 'utf8');
  const dir = path.dirname(entryFile);
  const lines = raw.split(/\r?\n/);
  const parts = [];

  for (const line of lines) {
    const match = line.match(/^\s*@import\s+["']([^"']+)["'];\s*$/);
    if (match) {
      const target = path.resolve(dir, match[1]);
      parts.push(await inlineCss(target));
    } else {
      parts.push(line);
    }
  }

  return parts.join('\n');
}

function stripModuleSyntax(code) {
  return code
    .replace(/^\s*import\s+[^;]+;\s*$/gm, '')
    .replace(/^\s*export\s+(?=(?:async\s+)?(?:function|const|let|var|class)\b)/gm, '');
}

function safeJson(value) {
  return JSON.stringify(value).replace(/<\/script/gi, '<\\/script');
}

async function copyDir(src, dest) {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      await copyDir(srcPath, destPath);
    } else {
      await fs.copyFile(srcPath, destPath);
    }
  }
}

async function build() {
  const { DECK_CONFIG } = await import(pathToFileURL(path.join(ROOT, 'src/config/deck-config.js')).href);
  const { OFICINAS } = await import(pathToFileURL(path.join(ROOT, 'src/oficinas/index.js')).href);

  // 1. Consolidar CSS
  const css = await inlineCss(path.join(ROOT, 'src/styles/main.css'));

  // 2. Consolidar HTML de diapositivas para ambas versiones (actual + original)
  const preloadedVersions = {};
  const versionEntries = Object.entries(DECK_CONFIG.versions || {});
  for (const [versionId, version] of versionEntries) {
    const fragments = await Promise.all(
      version.slides.map((slide) => fs.readFile(path.join(ROOT, slide.file), 'utf8'))
    );
    preloadedVersions[versionId] = fragments.join('\n');
  }
  const defaultSlidesHtml = preloadedVersions[DECK_CONFIG.defaultVersion || 'actual'] || '';

  // 3. Consolidar JS en un IIFE compatible con apertura offline (file://)
  const [deckJs, galleryJs, ecosystemJs, mainJs] = await Promise.all([
    fs.readFile(path.join(ROOT, 'src/js/deck.js'), 'utf8'),
    fs.readFile(path.join(ROOT, 'src/js/gallery.js'), 'utf8'),
    fs.readFile(path.join(ROOT, 'src/js/ecosystem.js'), 'utf8'),
    fs.readFile(path.join(ROOT, 'src/js/main.js'), 'utf8')
  ]);

  const bundledJs = [
    '(() => {',
    `const DECK_CONFIG = ${safeJson(DECK_CONFIG)};`,
    `const OFICINAS = ${safeJson(OFICINAS)};`,
    `const PRELOADED_VERSIONS = ${safeJson(preloadedVersions)};`,
    stripModuleSyntax(deckJs),
    stripModuleSyntax(galleryJs),
    stripModuleSyntax(ecosystemJs),
    stripModuleSyntax(mainJs),
    '})();'
  ].join('\n\n');

  // 4. Ensamblar plantilla desde index.html
  let html = await fs.readFile(path.join(ROOT, 'index.html'), 'utf8');
  html = html.replace(
    /<link\s+rel="stylesheet"\s+href="src\/styles\/main\.css"\s*\/?>/i,
    `<style>\n${css}\n</style>`
  );
  html = html.replace(
    /<main\s+class="deck"\s+id="deck"[^>]*><\/main>/i,
    `<main class="deck" id="deck" aria-label="${DECK_CONFIG.deckAriaLabel}">\n${defaultSlidesHtml}\n</main>`
  );
  html = html.replace(
    /<script\s+type="module"\s+src="src\/js\/main\.js"><\/script>/i,
    `<script>\n${bundledJs}\n</script>`
  );

  await fs.rm(DIST, { recursive: true, force: true });
  await fs.mkdir(DIST, { recursive: true });
  await fs.writeFile(path.join(DIST, 'presentacion-gestion-personas.html'), html, 'utf8');
  await copyDir(path.join(ROOT, 'assets'), path.join(DIST, 'assets'));

  console.log('\n[OK] Versión compilada lista para uso offline/PDF:');
  console.log(`     ${path.join(DIST, 'presentacion-gestion-personas.html')}\n`);
}

build().catch((err) => {
  console.error('Error compilando la presentación:', err);
  process.exit(1);
});
