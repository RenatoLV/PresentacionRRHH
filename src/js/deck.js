/**
 * Controlador de navegación de diapositivas, cabecera institucional y progreso.
 */
export function initDeck(config) {
  const slides = [...document.querySelectorAll('.slide')];
  if (!slides.length) return null;

  const total = slides.length;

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
    subtitle.textContent = config.brand.subtitle;

    title.append(name, subtitle);
    lockup.append(logo, title);

    const printButton = document.createElement('button');
    printButton.type = 'button';
    printButton.className = 'print-button';
    printButton.textContent = config.brand.printLabel;
    printButton.setAttribute('aria-label', config.brand.printAriaLabel);
    printButton.addEventListener('click', () => window.print());

    brand.replaceChildren(lockup, printButton);
  });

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
    currentIndex = Math.max(0, Math.min(total - 1, targetIndex));
    slides.forEach((slide, index) => {
      const isActive = index === currentIndex;
      slide.classList.toggle('active', isActive);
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

  prevButton?.addEventListener('click', () => show(currentIndex - 1));
  nextButton?.addEventListener('click', () => show(currentIndex === total - 1 ? 0 : currentIndex + 1));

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
  });

  let startX = 0;
  document.addEventListener('touchstart', (event) => {
    startX = event.changedTouches[0].screenX;
  }, { passive: true });

  document.addEventListener('touchend', (event) => {
    if (document.querySelector('dialog[open]') || document.body.classList.contains('app-detail-open')) return;
    const dx = event.changedTouches[0].screenX - startX;
    if (Math.abs(dx) > 65) {
      show(currentIndex + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });

  const hashMatch = window.location.hash.match(/^#slide-(\d+)$/);
  const initialIndex = hashMatch ? Number(hashMatch[1]) - 1 : 0;
  show(Number.isFinite(initialIndex) ? initialIndex : 0);

  return { show };
}
