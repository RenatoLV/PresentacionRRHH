export const atencionesRrhh = {
  id: 'atenciones-rrhh',
  name: 'Atenciones RR.HH.',
  cardSubtitle: 'Registro de atenciones · trazabilidad · auditoría',
  sectionLabel: 'ATENCIONES RR.HH. · DIRECCIÓN',
  eyebrow: 'Dirección · registro y seguimiento de atenciones',
  title: 'Sistema de Atenciones de RR.HH.',
  lede: 'Registra, clasifica y audita las atenciones realizadas por Recursos Humanos a funcionarios y prestadores sobre Google Sheets y Apps Script.',
  flowAriaLabel: 'Flujo de Atenciones RR.HH.',
  steps: [
    {
      label: 'ACCESO CONTROLADO',
      title: 'Autenticación de ejecutivos de atención',
      description: 'Cada funcionario que atiende ingresa con su cuenta institucional y queda registrado como responsable del caso.'
    },
    {
      label: 'REGISTRO DE ATENCIÓN',
      title: 'Captura estructurada de consultas y trámites',
      description: 'Registra motivo de atención, unidad, estado y observaciones sin depender de planillas manuales dispersas.'
    },
    {
      label: 'SEGUIMIENTO Y AUDITORÍA',
      title: 'Historial de cambios y trazabilidad',
      description: 'Mantiene bitácora de auditoría por atención para responder consultas internas y medir demanda mensual.'
    },
    {
      label: 'INTEGRACIÓN PENDIENTE',
      title: 'Cruce manual con nómina actual',
      description: 'Al depender de Google Sheets, requiere mantener copias locales actualizadas en lugar de consultar una base central.'
    }
  ]
};
