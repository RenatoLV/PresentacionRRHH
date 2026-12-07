export const nominaMaestro = {
  id: 'nomina-maestro',
  name: 'Nómina Maestro',
  cardSubtitle: 'Gestión de dotación · Apps Script',
  sectionLabel: 'NÓMINA MAESTRO · DOTACIÓN',
  eyebrow: 'Dotación · Apps Script · gestión de estados',
  title: 'Nómina Maestro',
  lede: 'La interfaz de Apps Script actualiza la nómina y encola tareas futuras para su procesamiento programado y para los cierres mensuales.',
  flowAriaLabel: 'Flujo de Nómina Maestro',
  steps: [
    {
      label: 'GESTIÓN DE DOTACIÓN',
      title: 'Interfaz de gestión en Apps Script',
      description: 'Las usuarias ejecutan transiciones de estado desde la interfaz; la edición directa de la hoja se reserva para administración.'
    },
    {
      label: 'FUENTE MAESTRA',
      title: 'Estructura tabular por calidad contractual',
      description: 'El modelo combina campos comunes y específicos en 11 calidades contractuales, con alrededor de 43 columnas por calidad.'
    },
    {
      label: 'CAMBIOS PROGRAMADOS',
      title: '⚙️ TAREAS PROGRAMADAS',
      description: 'Los movimientos con fecha futura se almacenan en una cola; una tarea diaria procesa los registros vencidos.'
    },
    {
      label: 'CIERRE Y CONSULTA',
      title: 'Cierre mensual · respaldos · trazabilidad',
      description: 'En el cierre mensual, las bajas elegibles se trasladan a TÉRMINOS, se genera un respaldo y se protegen los pendientes. La trazabilidad documental de Nómina Maestro es independiente de la de Contratos.'
    }
  ],
  gallery: {
    ariaLabel: 'Capturas de Nómina Maestro',
    title: 'Vistas de Nómina Maestro',
    note: 'Capturas de referencia · identificadores personales anonimizados',
    lightboxTitle: 'Vista ampliada · Nómina Maestro',
    autoplay: true,
    autoplayMs: 5000,
    defaultIndex: 0,
    screens: [
      {
        label: 'Gestor de Estados',
        src: 'assets/nomina-screens/gestor-estados.png',
        alt: 'Modal Gestor Inteligente de Estados en Nómina Maestro, con datos personales anonimizados',
        caption: 'Gestor de Estados · selección de calidad, destinatarios y acción desde el modal.'
      },
      {
        label: 'Mover Bajas',
        src: 'assets/nomina-screens/mover-bajas.png',
        alt: 'Vista Mover Bajas al Historial, con identificadores anonimizados',
        caption: 'Mover Bajas · verifica elegibilidad documental antes del traslado a TÉRMINOS.'
      },
      {
        label: 'Cierre de Mes',
        src: 'assets/nomina-screens/cierre-mes.png',
        alt: 'Cierre de mes con conteos y detalles personales anonimizados',
        caption: 'Cierre de Mes · preevaluación, bajas aptas, pendientes protegidos y nómina que continúa.'
      },
      {
        label: 'Respaldos',
        src: 'assets/nomina-screens/respaldos.png',
        alt: 'Carpetas de respaldo organizadas por estado',
        caption: 'Carpetas de Respaldo · consulta de carpetas de Drive por estado.'
      },
      {
        label: 'Seguimiento documental',
        src: 'assets/nomina-screens/seguimiento-documentacion.png',
        alt: 'Seguimiento de Documentación de Nómina Maestro, con datos personales anonimizados',
        caption: 'Seguimiento de Documentación · registro y rastreo del flujo de documentos emitidos.'
      }
    ]
  }
};
