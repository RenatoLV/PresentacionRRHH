import { nominaMaestro } from './nomina-maestro.js';
import { contratos } from './contratos.js';
import { nuevosIngresos } from './nuevos-ingresos.js';

/**
 * Oficina de Movimiento de Personal — Responsable: Bastián (@bastianfigueroabaez-hub)
 * Para agregar una nueva aplicación, crea un archivo en esta carpeta e impórtalo aquí.
 */
export const oficinaBastian = {
  id: 'omp',
  name: 'Oficina de Movimiento de Personal',
  owner: 'Bastian',
  githubUser: 'bastianfigueroabaez-hub',
  theme: {
    titleColor: '#725a9f',
    edgeColor: '#b9a8e1',
    washColor: '#f4f0fb'
  },
  apps: [
    nominaMaestro,
    contratos,
    nuevosIngresos
  ]
};
