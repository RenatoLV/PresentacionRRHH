import { createAppGallery } from './gallery.js';

/**
 * Renderiza las oficinas y aplicaciones de la Diapositiva 3 y gestiona la vista de detalle.
 */
export function initEcosystem(oficinas) {
  const container = document.getElementById('departmentApps');
  const ecosystemView = document.getElementById('ecosystemView');
  const appDetailView = document.getElementById('appDetailView');
  const detailSectionName = document.getElementById('detailSectionName');
  const detailBody = document.getElementById('appDetailBody');
  const backButton = document.getElementById('backToApps');

  if (!container || !ecosystemView || !appDetailView || !detailBody || !backButton) {
    return;
  }

  let activeGallery = null;
  let lastTriggerButton = null;
  const allAppButtons = [];

  function createDetailHeading(app) {
    const heading = document.createElement('div');
    heading.className = 'detail-heading';

    const inner = document.createElement('div');
    const eyebrow = document.createElement('p');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = app.eyebrow || 'Flujo operativo';

    const title = document.createElement('h2');
    title.textContent = app.title || app.name;

    const lede = document.createElement('p');
    lede.className = 'lede';
    lede.textContent = app.lede || '';

    inner.append(eyebrow, title, lede);
    heading.append(inner);
    return heading;
  }

  function renderPendingDetail(app) {
    detailBody.replaceChildren();
    detailBody.append(createDetailHeading(app));

    const card = document.createElement('div');
    card.className = 'generic-detail-card';
    card.textContent =
      app.pendingSummary ||
      'Hoja propia　·　Nómina Maestro como referencia　·　CAS Chile cuando el proceso lo requiere.';
    detailBody.append(card);
  }

  function renderFullDetail(app) {
    detailBody.replaceChildren();
    detailBody.append(createDetailHeading(app));

    const layout = document.createElement('div');
    layout.className = 'app-detail-layout';

    const flowCol = document.createElement('section');
    flowCol.className = 'app-flow-column';
    flowCol.setAttribute('aria-label', app.flowAriaLabel || `Flujo de ${app.name}`);

    const flowList = document.createElement('div');
    flowList.className = 'app-flow-vertical';

    (app.steps || []).forEach((step, index) => {
      const article = document.createElement('article');
      article.className = 'app-flow-step';

      const num = document.createElement('span');
      num.className = 'flow-number';
      num.textContent = String(index + 1);

      const copy = document.createElement('div');
      const small = document.createElement('small');
      small.textContent = step.label || '';

      const strong = document.createElement('strong');
      strong.textContent = step.title || '';

      const desc = document.createElement('p');
      if (step.descriptionHtml) {
        desc.innerHTML = step.descriptionHtml;
      } else {
        desc.textContent = step.description || '';
      }

      copy.append(small, strong, desc);
      article.append(num, copy);
      flowList.append(article);
    });

    flowCol.append(flowList);

    if (app.statusNote) {
      const note = document.createElement('p');
      note.className =
        app.statusNote.variant === 'amber'
          ? 'app-status-note app-status-note--amber'
          : 'app-status-note';
      const noteLabel = document.createElement('strong');
      noteLabel.textContent = `${app.statusNote.label} `;
      note.append(noteLabel, document.createTextNode(app.statusNote.text));
      flowCol.append(note);
    }

    layout.append(flowCol);

    if (app.gallery && app.gallery.screens?.length) {
      activeGallery = createAppGallery(app);
      layout.append(activeGallery.element);
    }

    detailBody.append(layout);
  }

  function openApp(app, triggerButton) {
    if (activeGallery) {
      activeGallery.destroy();
      activeGallery = null;
    }

    lastTriggerButton = triggerButton;
    allAppButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn === triggerButton));
    });

    detailSectionName.textContent = app.sectionLabel || `${app.name} · VISTA GENERAL`;

    if (app.pending || !app.steps?.length) {
      renderPendingDetail(app);
    } else {
      renderFullDetail(app);
    }

    ecosystemView.hidden = true;
    appDetailView.hidden = false;
    document.body.classList.add('app-detail-open');
    backButton.focus();
  }

  function closeApp() {
    if (activeGallery) {
      activeGallery.destroy();
      activeGallery = null;
    }

    appDetailView.hidden = true;
    ecosystemView.hidden = false;
    document.body.classList.remove('app-detail-open');
    allAppButtons.forEach((btn) => btn.setAttribute('aria-pressed', 'false'));
    lastTriggerButton?.focus();
  }

  // Renderizar los grupos de oficinas
  container.replaceChildren();
  oficinas.forEach((oficina) => {
    const section = document.createElement('section');
    section.className = `department-group unit-${oficina.id}`;
    if (oficina.theme?.titleColor) {
      section.style.setProperty('--unit-title', oficina.theme.titleColor);
    }

    const h3 = document.createElement('h3');
    h3.append(document.createTextNode(`${oficina.name} `));
    const ownerSpan = document.createElement('span');
    ownerSpan.textContent = `(${oficina.owner})`;
    h3.append(ownerSpan);

    const grid = document.createElement('div');
    grid.className = 'app-grid';
    grid.setAttribute('role', 'group');
    grid.setAttribute('aria-label', oficina.name);

    oficina.apps.forEach((app) => {
      const button = document.createElement('button');
      button.className = 'app-select';
      button.type = 'button';
      button.dataset.app = app.id;
      button.setAttribute('aria-pressed', 'false');
      if (oficina.theme?.edgeColor) {
        button.style.setProperty('--edge', oficina.theme.edgeColor);
      }
      if (oficina.theme?.washColor) {
        button.style.setProperty('--wash', oficina.theme.washColor);
      }

      const strong = document.createElement('strong');
      strong.textContent = app.name;

      const small = document.createElement('small');
      small.textContent = app.cardSubtitle || 'Flujo disponible al seleccionarla';

      const icon = document.createElement('span');
      icon.className = 'sheet-mini';
      icon.setAttribute('aria-hidden', 'true');
      for (let i = 0; i < 4; i += 1) {
        icon.append(document.createElement('i'));
      }

      button.append(strong, small, icon);
      button.addEventListener('click', () => openApp(app, button));

      allAppButtons.push(button);
      grid.append(button);
    });

    section.append(h3, grid);
    container.append(section);
  });

  backButton.addEventListener('click', closeApp);

  document.addEventListener('keydown', (event) => {
    if (
      event.key === 'Escape' &&
      !appDetailView.hidden &&
      !document.querySelector('dialog[open]')
    ) {
      closeApp();
    }
  });
}
