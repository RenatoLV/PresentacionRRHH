export const nuevosIngresos = {
  id: 'nuevos-ingresos',
  name: 'Nuevos Ingresos',
  cardSubtitle: 'Gestión de expedientes · integración · incorporación',
  sectionLabel: 'NUEVOS INGRESOS · EXPEDIENTES',
  eyebrow: 'RR.HH. · gestión de expedientes · integración',
  title: 'Nuevos Ingresos',
  lede: 'El flujo gestiona el expediente desde su creación y generación documental hasta las integraciones con Nómina y Contratos, la bienvenida y el archivado.',
  flowAriaLabel: 'Flujo de Nuevos Ingresos',
  steps: [
    {
      label: 'REGISTRO · ID DE INGRESO',
      title: 'Generar un expediente',
      description: 'Cada ingreso recibe un identificador único; una persona puede mantener varios expedientes por reingreso o cambio de modalidad.'
    },
    {
      label: 'FORMULARIO · VALIDACIONES',
      title: 'Capturar y validar datos',
      description: 'El formulario captura datos personales y contractuales, destino, funciones, jornada y documentos. Los catálogos se sincronizan desde una copia local del Diccionario de Nómina Maestro.'
    },
    {
      label: 'DOCUMENTOS · TRASPASOS',
      title: 'Generar documentos e integrar registros',
      description: 'Genera documentos desde plantillas e integra datos con Nómina y la cola de Contratos, registrando estados y reintentos.'
    },
    {
      label: 'BIENVENIDA · CIERRE',
      title: 'Confirmar integraciones y archivar expediente',
      description: 'El flujo estándar se archiva cuando se confirman el traspaso a Nómina y la bienvenida; las cancelaciones siguen una ruta separada.'
    }
  ],
  gallery: {
    ariaLabel: 'Vistas de referencia de Nuevos Ingresos',
    title: 'Vistas de Nuevos Ingresos',
    note: 'Capturas referenciales · datos personales anonimizados',
    lightboxTitle: 'Vista ampliada · Nuevos Ingresos',
    autoplay: true,
    autoplayMs: 5000,
    defaultIndex: 1,
    screens: [
      {
        label: 'Acceso',
        src: 'assets/new-income-screens/acceso.png',
        alt: 'Acceso de Nuevos Ingresos',
        caption: 'Acceso · pantalla de preparación del espacio de trabajo.'
      },
      {
        label: 'Ingresos',
        src: 'assets/new-income-screens/ingresos-pendientes.png',
        alt: 'Panel de ingresos pendientes, con nombres y RUT anonimizados',
        caption: 'Ingresos · bandeja de expedientes y estados de avance; las cifras son referenciales.'
      },
      {
        label: 'Calidad',
        src: 'assets/new-income-screens/tipo-prestador.png',
        alt: 'Selector de calidad para el ingreso',
        caption: 'Calidad contractual · selección de categoría de prestador.'
      },
      {
        label: 'Formulario',
        src: 'assets/new-income-screens/completar-expediente.png',
        alt: 'Formulario de ingreso en pasos',
        caption: 'Formulario · antecedentes personales, contacto y datos del ingreso.'
      },
      {
        label: 'Jornada',
        src: 'assets/new-income-screens/configurar-jornada.png',
        alt: 'Configuración de jornada semanal por tramos',
        caption: 'Jornada · configuración de días y tramos horarios con resumen semanal.'
      }
    ]
  }
};
