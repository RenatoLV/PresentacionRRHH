import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

async function exists(relPath) {
  try {
    await fs.access(path.join(ROOT, relPath));
    return true;
  } catch {
    return false;
  }
}

async function run() {
  const errors = [];
  const warnings = [];

  const { DECK_CONFIG } = await import(pathToFileURL(path.join(ROOT, 'src/config/deck-config.js')).href);
  const { OFICINAS } = await import(pathToFileURL(path.join(ROOT, 'src/oficinas/index.js')).href);

  // 1. Validar logo institucional
  if (!(await exists(DECK_CONFIG.brand.logoSrc))) {
    errors.push(`Logo institucional faltante: ${DECK_CONFIG.brand.logoSrc}`);
  }

  // 2. Validar archivos de diapositivas e imágenes referenciadas en HTML
  const slideIds = new Set();
  for (const slide of DECK_CONFIG.slides) {
    if (slideIds.has(slide.id)) {
      errors.push(`ID de diapositiva duplicado: "${slide.id}"`);
    }
    slideIds.add(slide.id);

    if (!(await exists(slide.file))) {
      errors.push(`Archivo de diapositiva faltante: ${slide.file}`);
      continue;
    }

    const html = await fs.readFile(path.join(ROOT, slide.file), 'utf8');
    if (!html.trim()) {
      errors.push(`Diapositiva vacía: ${slide.file}`);
    }

    const imgMatches = html.matchAll(/<img[^>]+src="([^"]+)"/gi);
    for (const match of imgMatches) {
      const src = match[1];
      if (!/^https?:\/\//i.test(src) && !(await exists(src))) {
        errors.push(`Imagen faltante en ${slide.file}: ${src}`);
      }
    }
  }

  // 3. Validar oficinas y aplicaciones
  const officeIds = new Set();
  const appIds = new Set();
  let totalApps = 0;
  let totalScreens = 0;

  for (const oficina of OFICINAS) {
    if (!oficina.id || officeIds.has(oficina.id)) {
      errors.push(`ID de oficina inválido o duplicado: "${oficina.id}"`);
    }
    officeIds.add(oficina.id);

    for (const app of oficina.apps || []) {
      totalApps += 1;
      if (!app.id || appIds.has(app.id)) {
        errors.push(`ID de aplicación inválido o duplicado en oficina "${oficina.name}": "${app.id}"`);
      }
      appIds.add(app.id);

      if (!app.name) {
        errors.push(`Aplicación "${app.id}" sin nombre.`);
      }

      if (app.pending) {
        warnings.push(`Aplicación pendiente de completar: ${app.name} (${oficina.owner})`);
        continue;
      }

      if (!Array.isArray(app.steps) || app.steps.length === 0) {
        errors.push(`Aplicación "${app.name}" marcada como completa pero sin pasos (steps).`);
      }

      const screens = app.gallery?.screens || [];
      if (screens.length === 0) {
        warnings.push(`Aplicación "${app.name}" no tiene capturas en gallery.screens.`);
      }

      for (const screen of screens) {
        totalScreens += 1;
        if (!screen.src || !(await exists(screen.src))) {
          errors.push(`Captura faltante en "${app.name}" (${oficina.owner}): ${screen.src}`);
        }
      }
    }
  }

  console.log(`\nValidación de Presentación RR.HH.`);
  console.log(`- Diapositivas: ${DECK_CONFIG.slides.length}`);
  console.log(`- Oficinas: ${OFICINAS.length}`);
  console.log(`- Aplicaciones: ${totalApps} (${totalScreens} capturas verificadas)`);

  if (warnings.length) {
    console.log('\nAvisos:');
    warnings.forEach((w) => console.log(`  [!] ${w}`));
  }

  if (errors.length) {
    console.error('\nErrores encontrados:');
    errors.forEach((e) => console.error(`  [X] ${e}`));
    process.exit(1);
  }

  console.log('\n[OK] Todas las diapositivas, módulos de oficinas e imágenes son válidos.\n');
}

run().catch((err) => {
  console.error('Error ejecutando validación:', err);
  process.exit(1);
});
