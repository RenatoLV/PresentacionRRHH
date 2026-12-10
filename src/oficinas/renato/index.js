import { informesHonorarios } from './informes-honorarios.js';
import { atencionesRrhh } from './atenciones-rrhh.js';
import { perfilesCargo } from './perfiles-cargo.js';

/**
 * Dirección — Responsable: Renato (@RenatoLV)
 * Para agregar o completar una aplicación, edita solo los archivos de esta carpeta.
 */
export const oficinaRenato = {
  id: 'direccion',
  name: 'Dirección',
  owner: 'Renato',
  githubUser: 'RenatoLV',
  theme: {
    titleColor: '#a66a2b',
    edgeColor: '#e8bd8c',
    washColor: '#fff5e8'
  },
  apps: [
    informesHonorarios,
    atencionesRrhh,
    perfilesCargo
  ]
};
