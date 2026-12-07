/**
 * Configuración global de la presentación.
 * Para reordenar o agregar diapositivas, modifica únicamente `slides`.
 */
export const DECK_CONFIG = {
  documentTitleSuffix: 'Gestión de Personas',
  deckAriaLabel: 'Presentación: evolución de la Plataforma de Gestión de Personas',
  brand: {
    logoSrc: 'assets/municipalidad-logos.png',
    logoAlt: 'Municipalidad de Coquimbo · Coquimbo es su gente',
    title: 'GESTIÓN DE PERSONAS',
    subtitle: 'Propuesta de evolución',
    printLabel: 'Imprimir / PDF',
    printAriaLabel: 'Imprimir o guardar la presentación como PDF'
  },
  footerLabel: 'OFICINA DE MOVIMIENTO DE PERSONAL　·　MODERNIZACIÓN DE LA GESTIÓN',
  slides: [
    { id: 'portada', file: 'src/slides/01-portada.html' },
    { id: 'etl', file: 'src/slides/02-pipeline-etl.html' },
    { id: 'ecosistema', file: 'src/slides/03-ecosistema.html' },
    { id: 'datos', file: 'src/slides/04-entorno-datos.html' },
    { id: 'arquitectura', file: 'src/slides/05-arquitectura-modular.html' },
    { id: 'requerimientos', file: 'src/slides/06-requerimientos.html' },
    { id: 'despliegue', file: 'src/slides/07-despliegue-alternativo.html' }
  ]
};
