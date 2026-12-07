export const contratos = {
  id: 'contratos',
  name: 'Contratos',
  cardSubtitle: 'Generación documental · RR.HH.',
  sectionLabel: 'CONTRATOS · GESTIÓN DOCUMENTAL',
  eyebrow: 'Generación documental · RR.HH. · flujo real',
  title: 'Aplicación de Contratos',
  lede: 'La aplicación consume tareas asignadas desde Nómina Maestro, genera documentos y mantiene su trazabilidad hasta el cierre.',
  flowAriaLabel: 'Flujo de generación documental',
  steps: [
    {
      label: 'ORIGEN · NÓMINA MAESTRO',
      title: 'TAREAS PROGRAMADAS',
      descriptionHtml: 'El proceso consulta la tarea asignada. Ejemplo de estado: <b>PENDIENTE (JGA)</b>.'
    },
    {
      label: 'ASIGNACIÓN Y DATOS',
      title: 'Enrutamiento · carga JSON',
      description: 'El identificador determina la responsable del trámite. El campo DATOS_JSON contiene la carga estructurada que consume el generador documental.'
    },
    {
      label: 'MAPEO Y REGLAS',
      title: 'Más de 50 marcadores de plantilla',
      description: 'El motor aplica reglas por calidad y tipo contractual, horarios, montos proporcionales y criterios municipales.'
    },
    {
      label: 'DOCUMENTO Y TRAZABILIDAD',
      title: 'Documento generado y trazable',
      descriptionHtml: 'La tarea queda <b>PROCESADO (JGA)</b> y el documento pasa a <b>Seguimiento_Contratos</b>.'
    }
  ],
  gallery: {
    ariaLabel: 'Capturas completas de la aplicación Contratos',
    title: 'Vistas de la aplicación',
    note: 'Capturas completas · datos personales ocultos',
    lightboxTitle: 'Vista ampliada · Contratos',
    autoplay: true,
    autoplayMs: 5000,
    defaultIndex: 1,
    screens: [
      {
        label: 'Acceso',
        src: 'assets/contract-screens/login.png',
        alt: 'Inicio de sesión de la plataforma de contratos',
        caption: 'Acceso interno de la plataforma.'
      },
      {
        label: 'Dashboard',
        src: 'assets/contract-screens/dashboard.png',
        alt: 'Dashboard de Contratos con métricas globales',
        caption: 'Dashboard · métricas agregadas de referencia; pueden no corresponder al período actual.'
      },
      {
        label: 'Panel de control',
        src: 'assets/contract-screens/panel-control.png',
        alt: 'Panel de Control con filtros y etapas',
        caption: 'Panel de Control · filtros por responsable, etapa y calidad contractual.'
      },
      {
        label: 'Bandeja',
        src: 'assets/contract-screens/bandeja-universal.png',
        alt: 'Bandeja Universal de trámites',
        caption: 'Bandeja Universal · solicitudes y acciones para iniciar la gestión.'
      },
      {
        label: 'Historial',
        src: 'assets/contract-screens/historial.png',
        alt: 'Historial de Contratos con filtros de búsqueda',
        caption: 'Historial · búsqueda y consulta de documentos finalizados.'
      }
    ]
  }
};
