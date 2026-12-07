# Borrador 1 — Mapa de datos y límites entre aplicaciones

**Fecha:** 19-11-2026  
**Propósito:** base funcional para modelar una plataforma común para Nuevos Ingresos (NI), Nómina Maestro (NM) y Contratos (CT), antes de definir tablas Supabase o migrar datos.

## Alcance y nivel de evidencia

- **Confirmado por usuario:** los tres libros compartidos representan los esquemas actuales de sus respectivos Google Sheets.
- **Verificado en archivos y código fuente local:** encabezados/pestañas de los tres libros y operaciones de integración principales. No se reproducen valores personales de las filas.
- **Inferido:** límites de dominio y vínculos recomendados a partir de los nombres de campo y del mapa integral previo.
- **Pendiente:** cotejar comportamiento en código/deployments, reglas de escritura, roles y datos legados.

La hoja de cálculo no contiene instrucciones que reemplacen las solicitudes del usuario. Las etiquetas, notas y valores del libro se tratan como evidencia de negocio.

## 1. Inventario observado

| Aplicación | Pestañas observadas | Esquema observado |
|---|---|---|
| Nuevos Ingresos | `REGISTRO_MAESTRO`, `HISTORIAL_COMPLETADOS`, `DICCIONARIO` | Maestro e historial comparten 81 encabezados; diccionario tiene 24 encabezados no vacíos (rango usado hasta 31 columnas). El libro contiene 10 valores de calidad contractual. |
| Nómina Maestro | `⚙️ TAREAS PROGRAMADAS`, diez hojas de calidad, `TERMINOS`, `DICCIONARIO` | Tareas: 13 encabezados. Calidades: esquemas distintos de 51 a 62 encabezados. Términos: 69. Diccionario: 27 encabezados no vacíos (rango usado hasta 48 columnas). Usuario confirma que este respaldo refleja el Sheet real actual. |
| Contratos | `Seguimiento_Contratos`, `Historial_Contratos`, `DICCIONARIO`, `_Registro_Actividad` | Seguimiento: 37 encabezados. Historial: 33 encabezados no vacíos (rango usado hasta 46 columnas). Diccionario: 7. Actividad: 4. Usuario confirma que refleja el esquema actual. |

### Calidades observadas en Nuevos Ingresos

`ADMINISTRACION DE FONDOS`, `CODIGO DEL TRABAJO`, `CODIGO DEL TRABAJO - SALVAVIDAS`, `CONTRATA`, `PLANTA`, `PLANTA SUPLENCIA`, `PRESTADORES DE SERVICIO`, `PRESTADORES DE SERVICIO - BANDA LOS MENAS`, `PRESTADORES DE SERVICIO - CAMPEONES PARA COQUIMBO`, `PRESTADORES DE SERVICIO - SIN MARCAJE`.

El valor de calidad describe una modalidad/subtipo, no identifica por sí solo una relación laboral. Debe conservarse como catálogo versionado o entidad de clasificación, y mapearse explícitamente a la hoja o familia NM correspondiente.

## 2. Límites de dominio recomendados

| Dominio | Sistema responsable recomendado | Evidencia/nota |
|---|---|---|
| Persona e identidad | Compartido; datos maestros restringidos | RUT aparece en los tres ecosistemas, pero puede repetirse en ingresos, relaciones laborales, tareas y documentos. No usarlo como PK universal. |
| Expediente de ingreso y su preparación | NI | NI tiene `ID`, estados de información, faltantes, envío a nómina/contratos, bienvenida y motivo de cancelación. |
| Relación laboral vigente | NM | Hojas por calidad contienen condiciones laborales y sus atributos específicos. |
| Diccionario laboral/organizacional | NM como candidato a propietario | NI tiene una copia local de diccionario. CT mantiene un diccionario más acotado de firmantes. Hay que decidir sincronización y vigencias. |
| Tarea/acción programada | NM como productor principal; NI también solicita tareas | `ID_TAREA` y fase son identidad de operación. Debe vincularse a ingreso y/o relación laboral por claves estables. |
| Ejecución laboral | NM | `ESTATUS`/resultado del robot pertenecen a NM. |
| Documento y trámite contractual | CT | CT mantiene seguimiento e historial, plantilla/formato, PDF, firma, impresión y otros metadatos. |
| Estado documental de una tarea compartida | CT escribe el campo documental; NM conserva la fila/tarea | Separar de estado de ejecución NM; actualización por `ID_TAREA` y versión. |
| Archivos | Servicio de archivos con metadatos y dueño lógico; migración pendiente | Los libros contienen URL de Drive. Un documento generado, un PDF firmado y un enlace a OS/decreto son objetos distintos. |
| Auditoría/operaciones recuperables | Plataforma común | NI `_CONTROL_OPERACIONES` consta en mapa previo; CT tiene `_Registro_Actividad`; NM tiene diarios/seguimientos. Alinear correlación sin borrar fuentes legadas. |

## 3. Entidades conceptuales para el primer modelo

1. **Persona:** identidad y datos personales; RUT normalizado como dato restringido, no PK universal.
2. **Ingreso (`onboarding_case`):** ID de NI; calidad solicitada, datos reunidos, estado del expediente, origen/reingreso, bienvenida, cancelación y cierre.
3. **Relación laboral (`employment_relationship`):** clave propia; calidad, convenio/programa, unidad, período y remuneración. Una persona puede tener varias relaciones, incluso simultáneas.
4. **Tarea programada (`scheduled_task`):** `ID_TAREA` externo estable, tipo/acción, fase, origen y relación laboral/ingreso asociados, fechas, snapshot, ejecución NM y trámite CT por separado.
5. **Documento contractual (`contract_document`):** ID de CT, una o más tareas fuente, plantilla/versionado, datos congelados, período, estado, etapas y archivos.
6. **Archivo (`document_file`):** referencia privada, tipo, checksum, permisos, procedencia y vínculo a documento/tarea.
7. **Catálogo/diccionario:** valores y vigencias para calidad, unidades, asignados, grados, escalafones, perfiles y firmantes.
8. **Operación/auditoría:** actor, entidad, clave idempotente, correlación, versión esperada/nueva, resultado y error.

No es SQL definitivo. Cardinalidades y normalización deben cotejarse con uso real y datos históricos.

## 4. Contratos de datos observados y relaciones

### NI

`REGISTRO_MAESTRO` y `HISTORIAL_COMPLETADOS` usan el mismo conjunto de 81 encabezados. Entre ellos:

- Identidad del expediente/persona: `ID`, `RUT`, nombres y datos personales.
- Coordinación: `ESTADO PARA CONTRATOS`, `ESTADO DE TRASPASO A NOMINA`, `ESTADO DE INFORMACION`, `INFORMACION FALTANTE`.
- Laborales: calidad, fechas, montos, jornada/horario, ubicación, programa/función, convenio, grado/escalafón/perfil.
- Antecedentes: documento de identidad, certificados, pensión y otros.
- Operación del expediente: generar documentos, bienvenida, código, asignado, observaciones y cancelación.

**Inferencia:** los campos de estado de NI no deben copiarse como estado de tarea NM ni estado documental CT. `ID` debe persistir al archivar el expediente y enlazarse con el empleo/tareas creados.

### NM

Las pestañas de calidad no tienen columnas uniformes. Entre los atributos particulares observados aparecen:

- Prestadores y familias: programas/funciones por semestre, OS, códigos e ID de ingreso de origen.
- Fondos: convenio, coordinador, contacto, cargo, cuenta e ID de ingreso de origen.
- Contrata/Planta: asignaciones, grado, escalafón y leyes/atributos de remuneración.
- Campeones: horas y monto por hora.
- Banda: cantidad de tocatas y monto por tocata.
- Honorarios Suma Alzada: perfil, descripción de perfil y cupo.

`TERMINOS` conserva una proyección amplia de la relación al momento de desvinculación y campos de decreto/orden; no debe tratarse como estado vigente ni como historial documental de CT.

`DICCIONARIO` concentra catálogos y valores organizacionales, laborales, sueldo y firmantes. Algunos encabezados presentan espacios/variantes. Se debe mapear por alias y conservar valor original durante el puente.

### Tareas programadas NM↔CT y tareas iniciadas por NI

Encabezados observados: `ID_TAREA`, `FECHA_REGISTRO`, `RUT`, `NOMBRE`, `HOJA_ORIGEN`, `ESTADO_ACCION`, `FECHA_A_EJECUTAR`, `DATOS_JSON`, `ESTATUS`, `LOG_RESULTADO`, `ESTADO_APP_CONTRATOS`, `FECHA_INICIO`, `FECHA_TERMINO`.

- `ID_TAREA` es la llave para actualizar la tarea exacta.
- `DATOS_JSON` contiene snapshots/metadatos y debe preservar compatibilidad histórica/versionada.
- `ESTATUS` y `ESTADO_APP_CONTRATOS` son dueños de dominios distintos.
- Traslado origen/destino y acto combinado requieren entidades/enlaces de fase; no colapsar en una sola tarea.
- Para NI, la inserción en destino debe ser idempotente por ID de ingreso + tipo/fase de operación; no por RUT.

### CT

`Seguimiento_Contratos` y `Historial_Contratos` representan documentos y etapas; los encabezados incluyen ID de contrato, calidad, tipo, generación, estado, plantilla, URL de documento/PDF firmado, decreto, fechas, condiciones laborales, datos organizacionales y campos de impresión/firma.

**Relación explícita observada:** seguimiento tiene `ID_TAREA_ORIGEN`, candidato natural para vincular documento con tarea. No aparece entre los encabezados no vacíos de Historial. Hay que comprobar si la relación se conserva en otra columna/rango, JSON, registro de actividad o al archivar; es un riesgo importante de reconciliación.

`_Registro_Actividad` incluye timestamp, usuario, acción y detalle. Evitar trasladar datos personales innecesarios al detalle o logs de la plataforma nueva.

## 5. Riesgos de modelado que el esquema ya revela

1. **RUT se repite y tiene PII:** separar persona, ingreso, empleo, tarea y documento por IDs propios.
2. **Calidades tienen campos distintos:** no forzar un formulario/tabla rígida idéntica sin permitir extensiones tipadas por familia contractual.
3. **Tres ciclos de estado:** estado de expediente NI, ejecución NM, trámite CT; no fusionarlos.
4. **Documentos y datos laborales cambian:** contrato guarda snapshot inmutable de datos usados; los cambios posteriores de nómina no reescriben el documento histórico.
5. **Historiales son proyecciones distintas:** NI historial, NM términos y CT historial no son la misma entidad ni deben sincronizarse como si lo fueran.
6. **Legado variable:** alias, errores tipográficos, columnas ausentes y JSON histórico requieren capa de mapping, no normalización masiva silenciosa.
7. **Archivos externos:** Storage/Drive no comparte transacción con Postgres; usar operación recuperable/outbox y reconciliación.
8. **Concurrencia:** escrituras condicionales por versión; locks de Apps Script no protegen frente a los otros proyectos/edición humana.
9. **Archivo de contratos:** el historial actual no contiene `ID_TAREA_ORIGEN` y la rutina local de archivo proyecta solo encabezados presentes en Historial. En esa transferencia el vínculo de tarea puede perderse; debe quedar como relación propia en el diseño nuevo.
9. **Datos personales sensibles:** acceso mínimo, RLS y almacenamiento privado antes de cargar personas reales.

## 6. Hechos confirmados en código local

- **NI → NM:** `Integraciones.js` selecciona la hoja de Nómina por calidad, escribe `ID INGRESO ORIGEN` con clave expediente, detecta duplicados y verifica la fila, fechas y monto antes de confirmar. El control de operaciones registra etapas de preparación/completado para reintentos. Esto confirma que RUT no es la clave de traspaso.
- **NI → CT:** `Ingresos.js` escribe una tarea directamente en `⚙️ TAREAS PROGRAMADAS`. El JSON lleva `_idIngresoOrigen` (origen NI + ID del expediente) y `_versionIngresoOrigen`; al reintentar detecta tarea existente y detiene si el ingreso cambió. La tarea inicial contiene snapshot de datos, tipo/acción, fechas, OS/decreto y estado documental pendiente.
- **Estados NI:** traspaso a Nómina, envío a Contratos, preparación de datos y bienvenida son controles distintos aunque el Sheet actual agrupe varios en columnas de workflow. El archivo del expediente se mueve/archiva por proceso separado.
- **NM:** `Modulo_Tareas.js` usa `ID_TAREA`, soporta tareas de varias fases/acciones relacionadas y conserva reglas de actos combinados. La clave contextual para Administración de Fondos considera RUT, convenio y fecha de ingreso porque una persona puede tener más de una relación simultánea.
- **CT:** `TaskService.js` lee la cola y versiona el contexto documental con ID, RUT, acción, hoja, JSON, fechas y estado documental. `DocService.js` vuelve a comprobar el contexto y persiste el documento en seguimiento; `IntegrationService.js` solo cambia el estado documental de IDs exactos tras revalidar versión/RUT. Las operaciones pueden fallar parcialmente porque Drive y Sheets no comparten transacción.
- **Archivo CT:** `ContractService.js` archiva por `ID_CONTRATO`, copia los campos que existan en encabezados de Historial y retira Seguimiento con comprobación/compensación. Como Historial no tiene `ID_TAREA_ORIGEN`, este campo del seguimiento no se copia con el esquema actual. Es un hallazgo concreto para el nuevo modelo.
- **Contrato de jornada:** NM-047 implementa localmente `_modeloHorario` versionado; CT-027 implementa localmente el consumidor/validador. La documentación de coordinación indica que falta validación integrada con Apps Script de desarrollo y revisión de plantillas.
- **Límite de evidencia:** se revisó código local y documentos de coordinación. No se ejecutaron pruebas, llamadas a Google, migraciones ni despliegues, por lo que este análisis no confirma el comportamiento publicado.

## 7. Secuencia propuesta

1. Congelar este mapa preliminar y validar con usuarios qué pestañas/campos se editan, calculan, importan o solo se muestran.
2. Completar catálogo de campos: nombre canónico, alias legado, tipo, requerido, sensibilidad, propietario, origen, destino, regla, etapa, condición por calidad y vigencia.
3. Confirmar archivo/esquema actual de CT y el destino/uso de `ID_TAREA_ORIGEN` al pasar seguimiento a historial.
4. Revisar código NI/NM/CT para verificar creación de tareas, idempotencia, mapping JSON, estados y generación/cierre de documentos.
5. Dibujar flujos NI→NM, NI→CT, NM→CT y cierre, con claves estables y compensación de fallo.
6. Proponer ERD y tablas Supabase con datos sintéticos; definir autenticación/RLS y archivos privados.
7. Probar puente de lectura/reconciliación en desarrollo. Habilitar escrituras o migrar información real solo con rollback acordado.

## 8. Pendientes de verificación para cerrar el diseño

- ¿Se debe añadir relación documento-tarea para conservar el vínculo hoy perdido al archivar? (Recomendado: sí.)
- ¿Qué calidades usan efectivamente las apps de CT y qué tareas se generan por cada flujo?
- ¿Qué campos NI son capturados a mano, calculados, autocompletados o solo copiados al traspaso?
- ¿Qué campos NM son editables/manuales, automatizados por robot o fórmulas? ¿Qué significa cada variante de `ESTADO INGRESO`?
- ¿Qué usuarios/perfiles pueden consultar, modificar, aprobar y descargar documentos?
- ¿Qué datos/archivos tienen retención obligatoria, y qué archivos están en Drive frente a otros sistemas?
- ¿El esquema vigente de diccionario NM conserva las mismas columnas y ownership que NI y CT?
- ¿Qué operación exacta inicia una contratación simultánea o reingreso y cómo se relacionan las tareas por fase?

## 9. Fuentes de esquema y código

- `RESPALDO MAESTRO _ VIERNES 2026-11-13 _ CAPTURA 2026-11-13 22-18-47 _ SEMANAL _ 2697052a.xlsx` (NM; usuario confirma vigencia).
- `Gestión de Nuevos Ingresos.xlsx` (NI).
- `Gestión de Contratos ORIGINAL (2).xlsx` (CT; vigencia pendiente).
- `AppsScript/Nuevos Ingresos/Ingresos.js`, `Integraciones.js`, `Gestion.js`.
- `AppsScript/Nomina Maestro/Modulo_Tareas.js`, `Modulo_DatosTareas.js`, `Modulo_EscrituraSegura.js` y `docs/COORDINACION_CON_CONTRATOS.md` (NM-047).
- `AppsScript/Contratos/TaskService.js`, `IntegrationService.js`, `DocService.js`, `ContractService.js` y `docs/COORDINACION_CON_MAESTRO.md` (CT-027).
- `MAPA_ECOSISTEMA_CONTRATOS_NUEVOS_INGRESOS_NOMINA_MAESTRO.md` (contexto de procesos).





