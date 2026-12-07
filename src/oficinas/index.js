import { oficinaBastian } from './bastian/index.js';
import { oficinaNatalia } from './natalia/index.js';
import { oficinaRenato } from './renato/index.js';

/**
 * Registro central de oficinas mostradas en la Diapositiva 3.
 * Cada colaborador trabaja únicamente dentro de su propia carpeta:
 * - src/oficinas/bastian/  (@bastianfigueroabaez-hub)
 * - src/oficinas/natalia/  (@natiaab)
 * - src/oficinas/renato/   (@RenatoLV)
 */
export const OFICINAS = [
  oficinaBastian,
  oficinaNatalia,
  oficinaRenato
];
