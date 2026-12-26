EMEG v109 - CORRECCIÓN DEFINITIVA DEL DIRECTORIO PX

Problema identificado en v108:
Los registros guardados en customEmployees podían no tener id. La sincronización genérica mergeRecords solo conservaba elementos con item.id, por lo que al sincronizar un cambio posterior podía descartar las asignaciones PX guardadas previamente.

Corrección:
- Cada técnico personalizado recibe un identificador estable derivado de su nombre normalizado.
- customEmployees se combina por nombre normalizado, no por un id opcional.
- La combinación conserva el PX ya asignado cuando una actualización posterior llega sin PX.
- allEmployees combina el padrón base con los datos personalizados sin perder el PX.
- Las asignaciones heredadas sin id se migran al cargar la aplicación.
- saveEmployeePX asigna id estable antes de guardar.

Conservación:
- Basado en el ZIP v108 proporcionado.
- No se modificaron credenciales ni rutas de Firebase.
- Se conservaron los módulos y recursos del ZIP original, incluido SCRAP.
- No se modificó la lógica del lector.
- No se alteraron los registros históricos existentes salvo el vínculo PX que ya realiza el módulo.

Prueba lógica:
- Guardar PX para técnico A.
- Guardar PX para técnico B.
- Combinar datos locales y remotos.
- Verificar que A y B conservan ambos sus PX.
