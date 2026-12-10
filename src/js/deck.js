/**
 * Controlador de navegación de diapositivas, cabecera institucional, selector de versión y progreso.
 */
export function initDeck(config, options = {}) {
  const slides = [...document.querySelectorAll('.slide')];
  if (!slides.length) return null;

  const { activeVersion = config.defaultVersion || 'actual', onSwitchVersion } = options;
  const versionMeta = config.versions?.[activeVersion];
  const total = slides.length;
  const controller = new AbortController();
  const { signal } = controller;

  // Estado de animaciones (activo por defecto, persistido en localStorage)
  const ANIM_STORAGE_KEY = 'presentacion-rrhh-animations';
  let animationsEnabled = true;
  try {
    const saved = window.localStorage.getItem(ANIM_STORAGE_KEY);
    if (saved === 'off') animationsEnabled = false;
  } catch {
    // Ignorar si localStorage no está disponible
  }
  document.body.classList.toggle('no-animations', !animationsEnabled);
  const animButtons = [];

  function syncAnimButtons() {
    document.body.classList.toggle('no-animations', !animationsEnabled);
    animButtons.forEach((btn) => {
      btn.textContent = animationsEnabled ? '✦ Animaciones: ON' : 'Animaciones: OFF';
      btn.classList.toggle('is-off', !animationsEnabled);
      btn.setAttribute('aria-pressed', String(animationsEnabled));
    });
  }

  function toggleAnimations() {
    animationsEnabled = !animationsEnabled;
    try {
      window.localStorage.setItem(ANIM_STORAGE_KEY, animationsEnabled ? 'on' : 'off');
    } catch {
      // Ignorar
    }
    syncAnimButtons();
  }

  slides.forEach((slide, index) => {
    slide.setAttribute('aria-label', `${index + 1} de ${total}`);
    const footStrong = slide.querySelector('.foot strong');
    if (footStrong) {
      footStrong.textContent = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    }
  });

  document.querySelectorAll('.brand').forEach((brand) => {
    const lockup = document.createElement('span');
    lockup.className = 'brand-lockup';

    const logo = document.createElement('img');
    logo.src = config.brand.logoSrc;
    logo.alt = config.brand.logoAlt;

    const title = document.createElement('span');
    title.className = 'brand-title';

    const name = document.createElement('strong');
    name.textContent = config.brand.title;

    const subtitle = document.createElement('small');
    subtitle.textContent = versionMeta?.subtitle || config.brand.subtitle;

    title.append(name, subtitle);
    lockup.append(logo, title);

    const actions = document.createElement('div');
    actions.className = 'brand-actions';

    const versionList = Object.values(config.versions || {});
    if (versionList.length > 1 && typeof onSwitchVersion === 'function') {
      const versionSelect = document.createElement('select');
      versionSelect.className = 'version-select';
      versionSelect.setAttribute('aria-label', 'Seleccionar versión de la presentación');

      // Mostrar en orden ascendente: Versión 1.0, Versión 1.1
      const ordered = [
        config.versions.original,
        config.versions.actual
      ].filter(Boolean);

      ordered.forEach((ver) => {
        const opt = document.createElement('option');
        opt.value = ver.id;
        opt.textContent = ver.label;
        opt.selected = ver.id === activeVersion;
        versionSelect.append(opt);
      });

      versionSelect.addEventListener('change', (event) => {
        onSwitchVersion(event.target.value);
      }, { signal });

      actions.append(versionSelect);
    }

    const animButton = document.createElement('button');
    animButton.type = 'button';
    animButton.className = 'anim-button';
    animButton.setAttribute('aria-label', 'Activar o desactivar animaciones de transición');
    animButton.addEventListener('click', toggleAnimations, { signal });
    animButtons.push(animButton);
    actions.append(animButton);

    const printButton = document.createElement('button');
    printButton.type = 'button';
    printButton.className = 'print-button';
    printButton.textContent = config.brand.printLabel;
    printButton.setAttribute('aria-label', config.brand.printAriaLabel);
    printButton.addEventListener('click', () => window.print(), { signal });
    actions.append(printButton);

    brand.replaceChildren(lockup, actions);
  });

  syncAnimButtons();

  const counter = document.getElementById('counter');
  const bar = document.getElementById('bar');
  const progress = document.querySelector('.progress');
  const prevButton = document.getElementById('prev');
  const nextButton = document.getElementById('next');

  if (progress) {
    progress.setAttribute('aria-valuemax', String(total));
  }

  let currentIndex = 0;

  function show(targetIndex) {
    const nextIndex = Math.max(0, Math.min(total - 1, targetIndex));
    const directionClass = nextIndex < currentIndex ? 'dir-prev' : 'dir-next';
    currentIndex = nextIndex;
    slides.forEach((slide, index) => {
      const isActive = index === currentIndex;
      slide.classList.remove('dir-next', 'dir-prev');
      slide.classList.toggle('active', isActive);
      if (isActive) {
        slide.classList.add(directionClass);
      }
      slide.setAttribute('aria-hidden', isActive ? 'false' : 'true');
    });

    const formatted = `${String(currentIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    if (counter) counter.textContent = formatted;
    if (bar) bar.style.width = `${((currentIndex + 1) / total) * 100}%`;
    if (progress) progress.setAttribute('aria-valuenow', String(currentIndex + 1));

    if (prevButton) prevButton.disabled = currentIndex === 0;
    if (nextButton) {
      const isLast = currentIndex === total - 1;
      nextButton.textContent = isLast ? 'Volver al inicio' : 'Siguiente →';
      nextButton.dataset.home = String(isLast);
      nextButton.setAttribute('aria-label', isLast ? 'Volver al inicio' : 'Diapositiva siguiente');
    }

    const heading = slides[currentIndex].querySelector('h1, h2')?.textContent?.trim() || '';
    document.title = `${currentIndex + 1} · ${heading} — ${config.documentTitleSuffix}`;
  }

  prevButton?.addEventListener('click', () => show(currentIndex - 1), { signal });
  nextButton?.addEventListener('click', () => show(currentIndex === total - 1 ? 0 : currentIndex + 1), { signal });

  document.addEventListener('keydown', (event) => {
    const hasOpenDialog = Boolean(document.querySelector('dialog[open]'));
    if (hasOpenDialog || document.body.classList.contains('app-detail-open')) return;

    const tag = event.target?.tagName;
    if (event.key === ' ' && (tag === 'BUTTON' || tag === 'A' || tag === 'INPUT' || tag === 'TEXTAREA')) {
      return;
    }

    if (['ArrowRight', 'PageDown', ' '].includes(event.key)) {
      event.preventDefault();
      show(currentIndex + 1);
    } else if (['ArrowLeft', 'PageUp'].includes(event.key)) {
      event.preventDefault();
      show(currentIndex - 1);
    } else if (event.key === 'Home') {
      show(0);
    } else if (event.key === 'End') {
      show(total - 1);
    }
  }, { signal });

  let startX = 0;
  document.addEventListener('touchstart', (event) => {
    startX = event.changedTouches[0].screenX;
  }, { passive: true, signal });

  document.addEventListener('touchend', (event) => {
    if (document.querySelector('dialog[open]') || document.body.classList.contains('app-detail-open')) return;
    const dx = event.changedTouches[0].screenX - startX;
    if (Math.abs(dx) > 65) {
      show(currentIndex + (dx < 0 ? 1 : -1));
    }
  }, { passive: true, signal });

  const hashMatch = window.location.hash.match(/^#slide-(\d+)$/);
  const initialIndex = hashMatch ? Number(hashMatch[1]) - 1 : 0;
  show(Number.isFinite(initialIndex) ? initialIndex : 0);

  return {
    show,
    destroy: () => controller.abort()
  };
}
