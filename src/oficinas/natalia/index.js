import { fiscalizacionRrhh } from './fiscalizacion-rrhh.js';
import { horasOrdenadas } from './horas-ordenadas.js';
import { app6 } from './app-6.js';

/**
 * Oficina de Fiscalización — Responsable: Natalia (@natiaab)
 * Para agregar o completar una aplicación, edita solo los archivos de esta carpeta.
 */
export const oficinaNatalia = {
  id: 'fiscalizacion',
  name: 'Oficina de Fiscalización',
  owner: 'Natalia',
  githubUser: 'natiaab',
  theme: {
    titleColor: '#355477',
    edgeColor: '#a8b7cf',
    washColor: '#f0f4fa'
  },
  apps: [
    fiscalizacionRrhh,
    horasOrdenadas,
    app6
  ]
};
