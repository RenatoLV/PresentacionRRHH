export const fiscalizacionRrhh = {
  id: 'fiscalizacion-rrhh',
  name: 'Fiscalización RR.HH.',
  cardSubtitle: 'Solicitudes · respaldos · consultas',
  sectionLabel: 'FISCALIZACIÓN RR.HH. · SOLICITUDES Y CONSULTAS',
  eyebrow: 'Oficina de Fiscalización · captura · validación · consulta',
  title: 'Sistema de Fiscalización de RR.HH.',
  lede: 'Módulos para registrar trámites, validar reglas de negocio, gestionar respaldos documentales y consultar datos de personas funcionarias.',
  flowAriaLabel: 'Flujo de Fiscalización de Recursos Humanos',
  steps: [
    {
      label: 'INGRESO DE SOLICITUDES',
      title: 'Capturar solicitudes y transacciones',
      description: 'Permisos y regularizaciones, reintegros, horas extras, vacaciones progresivas, jornada de reflexión, marcajes y emergencias climáticas.'
    },
    {
      label: 'VALIDACIÓN POR PROCESO',
      title: 'Validar datos y reglas de negocio',
      description: 'Valida datos contractuales, duplicados y adjuntos. Según el módulo, aplica reglas sobre fechas, jornadas, saldos, límites y elegibilidad.'
    },
    {
      label: 'RESPALDO Y REGISTRO',
      title: 'Persistir registros y documentos',
      description: 'Almacena documentos en Drive y confirma los registros. Las cargas por lote incorporan validación y, cuando aplica, reversión ante errores.'
    },
    {
      label: 'CONSULTA Y PLANIFICACIÓN',
      title: 'Consultar resultados e indicadores',
      description: 'Integra consultas de reintegros, horas extraordinarias, atrasos e inasistencias, base de funcionarios y planificación de oficina.'
    }
  ],
  statusNote: {
    variant: 'neutral',
    label: 'Estado documentado:',
    text: 'el Historial de Permisos mantiene una vista “Próximamente”; su panel de control V2 aún no está integrado.'
  },
  gallery: {
    ariaLabel: 'Vistas de referencia de Fiscalización RR.HH.',
    title: 'Vistas de Fiscalización',
    note: 'Capturas completas · datos personales anonimizados',
    lightboxTitle: 'Vista ampliada · Fiscalización',
    accentColor: '#079e9a',
    preserveMaskRatio: true,
    autoplay: false,
    defaultIndex: 0,
    screens: [
      {
        label: 'Inicio',
        src: 'assets/fiscalizacion-screens/inicio.png',
        alt: 'Inicio de la Oficina de Fiscalización',
        caption: 'Inicio · menú de módulos de ingreso y consulta.'
      },
      {
        label: 'Permisos',
        src: 'assets/fiscalizacion-screens/permisos.png',
        alt: 'Gestión de solicitudes, con identificadores anonimizados',
        caption: 'Permisos · captura de la vista de regularizaciones y solicitudes.',
        masks: [
          { left: '24%', top: '51%', width: '17%', height: '7%', text: 'Datos anonimizados' }
        ]
      },
      {
        label: 'Reintegros',
        src: 'assets/fiscalizacion-screens/reintegros.png',
        alt: 'Gestión de reintegros, con identificadores anonimizados',
        caption: 'Reintegros · ingreso, respaldo y asociación al mes correspondiente.',
        masks: [
          { left: '17%', top: '39%', width: '29%', height: '33%', text: 'Datos anonimizados' }
        ]
      },
      {
        label: 'Horas extras',
        src: 'assets/fiscalizacion-screens/horas-extras.png',
        alt: 'Gestión de horas extras, con datos personales ocultos',
        caption: 'Horas extras · revisión de registros y documentos de pago.',
        masks: [
          { left: '15%', top: '62%', width: '85%', height: '38%', text: 'Datos anonimizados' }
        ]
      },
      {
        label: 'Consulta',
        src: 'assets/fiscalizacion-screens/seguimiento-reintegros.png',
        alt: 'Panel de seguimiento de reintegros, con identificadores anonimizados',
        caption: 'Consulta de reintegros · filtros, métricas y seguimiento de casos.',
        masks: [
          { left: '17%', top: '85%', width: '25%', height: '15%', text: 'Datos anonimizados' }
        ]
      },
      {
        label: 'Timbrado',
        src: 'assets/fiscalizacion-screens/timbrado-pdf.png',
        alt: 'Timbrado de PDF, con datos personales ocultos',
        caption: 'Timbrado PDF · proceso de documentos asociados a una Nota Interna.',
        masks: [
          { left: '15%', top: '41%', width: '43%', height: '10%', text: 'Datos anonimizados' },
          { left: '15%', top: '89%', width: '43%', height: '10%', text: 'Identificador oculto' }
        ]
      },
      {
        label: 'Decretos y memos',
        src: 'assets/fiscalizacion-screens/decretos-memos.png',
        alt: 'Trazabilidad de decretos y memos, con correos ocultos',
        caption: 'Decretos y memos · registro documental y consulta de trazabilidad.',
        masks: [
          { left: '86%', top: '73%', width: '14%', height: '27%', text: 'Datos anonimizados' }
        ]
      },
      {
        label: 'Emergencias',
        src: 'assets/fiscalizacion-screens/emergencias-climaticas.png',
        alt: 'Registro de emergencias climáticas',
        caption: 'Emergencias climáticas · carga común, días personalizados y revisión de marcajes.'
      }
    ]
  }
};
