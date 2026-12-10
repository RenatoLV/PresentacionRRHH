/**
 * Configuración global de la presentación.
 * Soporta dos versiones intercambiables desde la barra superior:
 * - `actual`: Propuesta actualizada enfocada en solicitud a Informática, limitancias de Sheets/Apps Script y Acta del 04/11/2026.
 * - `original`: Primera presentación original (preservada intacta para referencia).
 */
export const DECK_CONFIG = {
  defaultVersion: 'actual',
  documentTitleSuffix: 'Gestión de Personas',
  deckAriaLabel: 'Presentación: solicitud de evolución de la Plataforma de Gestión de Personas',
  brand: {
    logoSrc: 'assets/municipalidad-logos.png',
    logoAlt: 'Municipalidad de Coquimbo · Coquimbo es su gente',
    title: 'GESTIÓN DE PERSONAS',
    subtitle: 'Solicitud a Informática · Migración desde Sheets',
    printLabel: 'Imprimir / PDF',
    printAriaLabel: 'Imprimir o guardar la presentación como PDF'
  },
  footerLabel: 'DIRECCIÓN DE RECURSOS HUMANOS　·　MODERNIZACIÓN DE LA GESTIÓN',
  versions: {
    actual: {
      id: 'actual',
      label: 'Versión 1.1',
      subtitle: 'Solicitud a Informática · Migración desde Sheets',
      slides: [
        { id: 'portada', file: 'src/slides-v2/01-portada.html' },
        { id: 'acta', file: 'src/slides-v2/02-acta-antecedentes.html' },
        { id: 'ecosistema', file: 'src/slides-v2/03-ecosistema-sheets.html' },
        { id: 'limitancias', file: 'src/slides-v2/04-limitancias-sheets.html' },
        { id: 'roles', file: 'src/slides-v2/05-trabajo-conjunto.html' },
        { id: 'solicitudes', file: 'src/slides-v2/06-solicitudes-informatica.html' },
        { id: 'scrum', file: 'src/slides-v2/07-plan-scrum.html' },
        { id: 'proximos-pasos', file: 'src/slides-v2/07-alternativas-pasos.html' }
      ]
    },
    original: {
      id: 'original',
      label: 'Versión 1.0',
      subtitle: 'Propuesta de evolución (versión original)',
      slides: [
        { id: 'portada', file: 'src/slides/01-portada.html' },
        { id: 'etl', file: 'src/slides/02-pipeline-etl.html' },
        { id: 'ecosistema', file: 'src/slides/03-ecosistema.html' },
        { id: 'datos', file: 'src/slides/04-entorno-datos.html' },
        { id: 'arquitectura', file: 'src/slides/05-arquitectura-modular.html' },
        { id: 'requerimientos', file: 'src/slides/06-requerimientos.html' },
        { id: 'despliegue', file: 'src/slides/07-despliegue-alternativo.html' }
      ]
    }
  },
  // Compatibilidad con scripts heredados
  slides: [
    { id: 'portada', file: 'src/slides-v2/01-portada.html' },
    { id: 'acta', file: 'src/slides-v2/02-acta-antecedentes.html' },
    { id: 'ecosistema', file: 'src/slides-v2/03-ecosistema-sheets.html' },
    { id: 'limitancias', file: 'src/slides-v2/04-limitancias-sheets.html' },
    { id: 'roles', file: 'src/slides-v2/05-trabajo-conjunto.html' },
    { id: 'solicitudes', file: 'src/slides-v2/06-solicitudes-informatica.html' },
    { id: 'scrum', file: 'src/slides-v2/07-plan-scrum.html' },
    { id: 'proximos-pasos', file: 'src/slides-v2/07-alternativas-pasos.html' }
  ]
};
