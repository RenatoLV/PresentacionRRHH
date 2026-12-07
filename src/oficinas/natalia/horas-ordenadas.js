export const horasOrdenadas = {
  id: 'horas-ordenadas',
  name: 'Horas Ordenadas',
  cardSubtitle: 'Horas extraordinarias · documentos',
  sectionLabel: 'HORAS ORDENADAS · HORAS EXTRAORDINARIAS Y DOCUMENTOS',
  eyebrow: 'Oficina de Fiscalización · gestión de horas · control documental',
  title: 'Horas Ordenadas',
  lede: 'Gestiona horas extraordinarias y documentos asociados mediante perfiles de acceso y permisos diferenciados.',
  flowAriaLabel: 'Flujo de Horas Ordenadas',
  steps: [
    {
      label: 'ACCESO Y PERFIL',
      title: 'Autenticar y resolver el perfil',
      description: 'La sesión institucional determina el perfil y el modo habilitado. El componente de servidor valida permisos en cada operación y deniega acciones no autorizadas.'
    },
    {
      label: 'MODO HORAS',
      title: 'Registrar horas por persona o Nota Interna',
      description: 'Permite ingresar horas del periodo, validar cargas asociadas a una Nota Interna y consultar o editar los registros habilitados.'
    },
    {
      label: 'MODO DOCUMENTOS',
      title: 'Actualizar metadatos y adjuntos',
      description: 'Consulta periodos históricos, actualiza número y fecha de NI, registra recepción, adjunta informes y vincula decretos. Este modo no permite modificar horas.'
    },
    {
      label: 'REGLAS Y CIERRE',
      title: 'Aplicar reglas de negocio y cierre',
      description: 'Aplica límites según calidad contractual y tipo de registro. El cierre mensual puede bloquear escrituras; el perfil administrador puede cambiar de modo y conserva únicamente los permisos asignados a ese perfil.'
    }
  ],
  statusNote: {
    variant: 'amber',
    label: 'Reglas destacadas:',
    text: 'hasta 100 horas consolidadas en general, con topes especiales para algunas calidades y tipos de registro.'
  },
  gallery: {
    ariaLabel: 'Vistas de referencia de Horas Ordenadas',
    title: 'Vistas de Horas Ordenadas',
    note: 'Capturas completas · datos personales anonimizados',
    lightboxTitle: 'Vista ampliada · Horas Ordenadas',
    accentColor: '#d39819',
    preserveMaskRatio: true,
    autoplay: false,
    defaultIndex: 0,
    screens: [
      {
        label: 'Inicio',
        src: 'assets/hours-ordered-screens/inicio.png',
        alt: 'Inicio de Horas Ordenadas',
        caption: 'Inicio · opciones para gestionar horas y documentos.'
      },
      {
        label: 'Carga por NI',
        src: 'assets/hours-ordered-screens/ingreso-nota-interna.png',
        alt: 'Carga por Nota Interna de horas extraordinarias, con datos personales ocultos',
        caption: 'Modo Horas · prelista, validación y carga de funcionarios por Nota Interna.',
        masks: [
          { left: '43%', top: '41%', width: '56%', height: '10%', text: 'Datos anonimizados' },
          { left: '12%', top: '75%', width: '88%', height: '16%', text: 'Datos anonimizados' },
          { left: '0%', top: '78%', width: '12%', height: '8%', text: 'Cuenta oculta' }
        ]
      },
      {
        label: 'Modo Documentos',
        src: 'assets/hours-ordered-screens/consulta-documentos.png',
        alt: 'Consulta de registros en modo Documentos, con datos personales ocultos',
        caption: 'Modo Documentos · selector histórico, informes y decretos asociados.',
        masks: [
          { left: '12%', top: '53%', width: '88%', height: '47%', text: 'Datos anonimizados' },
          { left: '0%', top: '78%', width: '12%', height: '8%', text: 'Cuenta oculta' }
        ]
      },
      {
        label: 'Consulta de horas',
        src: 'assets/hours-ordered-screens/consulta-horas.png',
        alt: 'Consulta de registros en modo Horas, con datos personales ocultos',
        caption: 'Modo Horas · consulta y edición de registros del periodo.',
        masks: [
          { left: '12%', top: '42%', width: '88%', height: '14%', text: 'Datos anonimizados' },
          { left: '0%', top: '78%', width: '12%', height: '8%', text: 'Cuenta oculta' }
        ]
      }
    ]
  }
};
