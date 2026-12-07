/**
 * Galería unificada de capturas con autoplay opcional, máscaras de anonimización
 * y lightbox modal nativo (<dialog closedby="any"> + fallback para navegadores sin closedby).
 */

let lightboxInitialized = false;
let onLightboxCloseCallback = null;

function renderMasks(container, masks = []) {
  container.replaceChildren();
  for (const mask of masks) {
    const span = document.createElement('span');
    span.className = 'redact-mask';
    span.textContent = mask.text || 'Datos anonimizados';
    span.style.left = mask.left;
    span.style.top = mask.top;
    span.style.width = mask.width;
    span.style.height = mask.height;
    container.append(span);
  }
}

function initSharedLightbox() {
  if (lightboxInitialized) return;
  const dialog = document.getElementById('appLightbox');
  if (!dialog) return;

  lightboxInitialized = true;

  // Fallback para navegadores sin soporte nativo de <dialog closedby="any">
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (event) => {
      pressedOutside = isOutside(event);
    });
    dialog.addEventListener('pointerup', (event) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    });
  }

  dialog.addEventListener('close', () => {
    dialog.returnValue = '';
    if (typeof onLightboxCloseCallback === 'function') {
      const cb = onLightboxCloseCallback;
      onLightboxCloseCallback = null;
      cb();
    }
  });
}

function openSharedLightbox({ title, screen, preserveMaskRatio, onClose }) {
  initSharedLightbox();
  const dialog = document.getElementById('appLightbox');
  const titleEl = document.getElementById('appLightboxTitle');
  const stageEl = document.getElementById('appLightboxStage');
  const imgEl = document.getElementById('appLightboxImage');
  const masksEl = document.getElementById('appLightboxMasks');
  const captionEl = document.getElementById('appLightboxCaption');
  if (!dialog || !imgEl || !stageEl || !masksEl) return;

  titleEl.textContent = title || 'Vista ampliada';
  stageEl.classList.toggle('lightbox-stage--ratio', Boolean(preserveMaskRatio));
  imgEl.src = screen.src;
  imgEl.alt = screen.alt || '';
  captionEl.textContent = screen.caption || '';
  renderMasks(masksEl, screen.masks);

  onLightboxCloseCallback = onClose || null;
  dialog.showModal();
}

/**
 * Monta una galería interactiva a partir de la definición `app.gallery`.
 * Retorna un objeto `{ element, destroy }` para limpiar intervalos y listeners al salir.
 */
export function createAppGallery(app) {
  initSharedLightbox();
  const gallery = app.gallery;
  const screens = gallery?.screens || [];

  const section = document.createElement('section');
  section.className = 'screen-gallery';
  section.setAttribute('aria-label', gallery.ariaLabel || `Vistas de ${app.name}`);
  if (gallery.accentColor) {
    section.style.setProperty('--accent', gallery.accentColor);
  }

  const head = document.createElement('div');
  head.className = 'screen-gallery-head';
  const headTitle = document.createElement('strong');
  headTitle.textContent = gallery.title || `Vistas de ${app.name}`;
  const headNote = document.createElement('small');
  headNote.textContent = gallery.note || 'Capturas de referencia · datos personales anonimizados';
  head.append(headTitle, headNote);

  const body = document.createElement('div');
  body.className = 'screen-gallery-body';

  const switches = document.createElement('div');
  switches.className = 'screen-switches';
  switches.setAttribute('role', 'group');
  switches.setAttribute('aria-label', `Seleccionar vista de ${app.name}`);

  const stage = document.createElement('button');
  stage.className = 'screen-stage screen-image-trigger';
  stage.type = 'button';
  stage.setAttribute('aria-label', `Ampliar captura actual de ${app.name}`);
  if (gallery.preserveMaskRatio) {
    stage.style.aspectRatio = '2 / 1';
  }

  const img = document.createElement('img');
  const masksHost = document.createElement('div');
  masksHost.setAttribute('aria-hidden', 'true');
  stage.append(img, masksHost);

  const caption = document.createElement('p');
  caption.className = 'screen-caption';
  caption.setAttribute('aria-live', 'polite');

  const buttons = screens.map((screen, index) => {
    const btn = document.createElement('button');
    btn.className = 'screen-switch';
    btn.type = 'button';
    btn.textContent = screen.label;
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', () => showScreen(index));
    switches.append(btn);
    return btn;
  });

  body.append(switches, stage);
  section.append(head, body, caption);

  let currentIndex = Math.min(gallery.defaultIndex ?? 0, Math.max(0, screens.length - 1));
  let timer = null;
  let pointerInside = false;
  let focusInside = false;
  let destroyed = false;

  const dialog = document.getElementById('appLightbox');

  function stopAutoplay() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function startAutoplay() {
    stopAutoplay();
    if (
      destroyed ||
      !gallery.autoplay ||
      screens.length <= 1 ||
      pointerInside ||
      focusInside ||
      dialog?.open ||
      document.hidden
    ) {
      return;
    }
    timer = setInterval(() => showScreen(currentIndex + 1), gallery.autoplayMs || 5000);
  }

  function showScreen(index) {
    if (!screens.length) return;
    currentIndex = (index + screens.length) % screens.length;
    const screen = screens[currentIndex];
    img.src = screen.src;
    img.alt = screen.alt || '';
    caption.textContent = screen.caption || '';
    renderMasks(masksHost, screen.masks);
    buttons.forEach((btn, i) => {
      btn.setAttribute('aria-pressed', String(i === currentIndex));
    });
  }

  stage.addEventListener('click', () => {
    if (!screens.length) return;
    stopAutoplay();
    openSharedLightbox({
      title: gallery.lightboxTitle || `Vista ampliada · ${app.name}`,
      screen: screens[currentIndex],
      preserveMaskRatio: Boolean(gallery.preserveMaskRatio),
      onClose: () => startAutoplay()
    });
  });

  const handlePointerEnter = () => {
    pointerInside = true;
    stopAutoplay();
  };
  const handlePointerLeave = () => {
    pointerInside = false;
    focusInside = false;
    startAutoplay();
  };
  const handleFocusIn = () => {
    focusInside = true;
    stopAutoplay();
  };
  const handleFocusOut = (event) => {
    if (!section.contains(event.relatedTarget)) {
      focusInside = false;
      startAutoplay();
    }
  };
  const handleVisibility = () => {
    if (document.hidden) {
      stopAutoplay();
    } else {
      startAutoplay();
    }
  };

  section.addEventListener('pointerenter', handlePointerEnter);
  section.addEventListener('pointerleave', handlePointerLeave);
  section.addEventListener('focusin', handleFocusIn);
  section.addEventListener('focusout', handleFocusOut);
  document.addEventListener('visibilitychange', handleVisibility);

  showScreen(currentIndex);
  startAutoplay();

  return {
    element: section,
    destroy() {
      destroyed = true;
      stopAutoplay();
      document.removeEventListener('visibilitychange', handleVisibility);
      if (dialog?.open) {
        dialog.close();
      }
    }
  };
}
