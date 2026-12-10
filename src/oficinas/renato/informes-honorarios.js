export const informesHonorarios = {
  id: 'informes-honorarios',
  name: 'Informes de Honorarios',
  cardSubtitle: '1.853 personas · PDF remuneraciones y transparencia',
  sectionLabel: 'INFORMES DE HONORARIOS · DIRECCIÓN',
  eyebrow: 'Dirección · Apps Script · generación y recepción mensual',
  title: 'Portal de Informes Mensuales de Honorarios',
  lede: 'Portal para generar informes mensuales de remuneraciones y transparencia, recibir sus versiones finales y registrar la entrega en Google Sheets y Drive.',
  flowAriaLabel: 'Flujo de Informes Mensuales de Honorarios',
  steps: [
    {
      label: 'ACCESO Y NÓMINA',
      title: 'Identificación por RUT y cruce con nómina',
      description: 'El prestador ingresa con su RUT y el sistema carga automáticamente sus datos contractuales desde la nómina vigente, dejando registro en auditoría de acceso.'
    },
    {
      label: 'EDICIÓN Y DOS PDF',
      title: 'Actividades, remuneraciones y transparencia',
      description: 'El editor permite redactar actividades con borrador de sesión y genera dos PDF institucionales: uno para remuneraciones y otro para transparencia con datos sensibles protegidos.'
    },
    {
      label: 'RECEPCIÓN MASIVA',
      title: 'Carga final, cruces y control de faltantes',
      description: 'Permite cargar PDF finales desde el computador o carpetas de Drive, revisar coincidencias, detectar faltantes o duplicados y exportar reportes CSV.'
    },
    {
      label: 'VOLUMEN Y LIMITANCIA',
      title: '1.853 personas · 1.500 a 2.000 informes al mes',
      description: 'Sin infraestructura institucional, Apps Script limita la generación simultánea y depende de cuotas de Google, reforzando la necesidad de una base de datos formal.'
    }
  ],
  statusNote: {
    variant: 'amber',
    label: 'Capacidad actual:',
    text: 'volumen objetivo de 1.853 honorarios (dos PDF por persona al mes). Requiere respaldo de infraestructura para alta concurrencia.'
  }
};
