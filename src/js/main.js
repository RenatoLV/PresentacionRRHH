import { DECK_CONFIG } from '../config/deck-config.js';
import { OFICINAS } from '../oficinas/index.js';
import { initDeck } from './deck.js';
import { initEcosystem } from './ecosystem.js';

let activeDeckController = null;

function resolveInitialVersion() {
  const params = new URLSearchParams(window.location.search);
  const requested = params.get('version');
  if (requested && DECK_CONFIG.versions?.[requested]) {
    return requested;
  }
  return DECK_CONFIG.defaultVersion || 'actual';
}

async function loadVersionSlides(deckElement, versionId) {
  // Soporte offline (build de un solo archivo): usa el mapa embebido si existe
  if (typeof PRELOADED_VERSIONS !== 'undefined' && PRELOADED_VERSIONS[versionId]) {
    deckElement.innerHTML = PRELOADED_VERSIONS[versionId];
    return;
  }

  const version = DECK_CONFIG.versions?.[versionId] || { slides: DECK_CONFIG.slides };
  const fragments = await Promise.all(
    version.slides.map(async (slide) => {
      const response = await fetch(slide.file);
      if (!response.ok) {
        throw new Error(`No se pudo cargar la diapositiva ${slide.file} (HTTP ${response.status})`);
      }
      return response.text();
    })
  );

  deckElement.innerHTML = fragments.join('\n');
}

async function renderVersion(deckElement, versionId, updateUrl = false) {
  if (activeDeckController) {
    activeDeckController.destroy();
    activeDeckController = null;
  }

  document.body.classList.remove('app-detail-open');
  document.body.dataset.version = versionId;

  await loadVersionSlides(deckElement, versionId);

  if (updateUrl && window.history?.replaceState) {
    const url = new URL(window.location.href);
    if (versionId === (DECK_CONFIG.defaultVersion || 'actual')) {
      url.searchParams.delete('version');
    } else {
      url.searchParams.set('version', versionId);
    }
    url.hash = '';
    window.history.replaceState({}, '', url);
  }

  activeDeckController = initDeck(DECK_CONFIG, {
    activeVersion: versionId,
    onSwitchVersion: (nextVersion) => renderVersion(deckElement, nextVersion, true)
  });
  initEcosystem(OFICINAS);
}

async function bootstrap() {
  const deckElement = document.getElementById('deck');
  if (!deckElement) return;

  try {
    const initialVersion = resolveInitialVersion();
    await renderVersion(deckElement, initialVersion, false);
  } catch (error) {
    console.error('Error al iniciar la presentación:', error);
    deckElement.innerHTML = `
      <section class="slide active">
        <div class="content">
          <p class="eyebrow">Error de carga</p>
          <h2>No fue posible cargar los módulos de la presentación</h2>
          <p class="lede">Para ver la presentación modular localmente, ejecute <code>npm run dev</code> y abra la dirección indicada en el navegador, o abra el archivo compilado con <code>npm run build</code>.</p>
        </div>
      </section>
    `;
  }
}

bootstrap();
