import { DECK_CONFIG } from '../config/deck-config.js';
import { OFICINAS } from '../oficinas/index.js';
import { initDeck } from './deck.js';
import { initEcosystem } from './ecosystem.js';

async function loadSlides(deckElement) {
  // Si el HTML ya trae las diapositivas pre-renderizadas (modo build offline), no recargarlas
  if (deckElement.querySelectorAll('.slide').length > 0) {
    return;
  }

  const fragments = await Promise.all(
    DECK_CONFIG.slides.map(async (slide) => {
      const response = await fetch(slide.file);
      if (!response.ok) {
        throw new Error(`No se pudo cargar la diapositiva ${slide.file} (HTTP ${response.status})`);
      }
      return response.text();
    })
  );

  deckElement.innerHTML = fragments.join('\n');
}

async function bootstrap() {
  const deckElement = document.getElementById('deck');
  if (!deckElement) return;

  try {
    await loadSlides(deckElement);
    initDeck(DECK_CONFIG);
    initEcosystem(OFICINAS);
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
