EMEG v108 - DIRECTORIO Y ACTUALIZACION DE PX

Novedad:
- El módulo Empleados ahora permite buscar técnicos y capturar/actualizar su PX.
- El PX se guarda en el directorio personal (customEmployees), prevaleciendo sobre el padrón base sin editar la lista original incluida en el código.
- Al guardar, EMEG vincula el PX a registros históricos cuyo nombre coincide tras normalizar mayúsculas, espacios y acentos.
- Se revisan auditorías, asignaciones, comportamientos, ejecuciones, pendientes, comportamientos generados, hallazgos de mantenimiento y seguimientos.
- Se informa cuántos registros históricos fueron vinculados.
- Los selectores de ejecución de técnicos y asignación de auditorías consultan el directorio combinado, por lo que los PX nuevos se muestran también en futuras capturas.
- Se evita guardar un PX que ya esté asignado a otro nombre del directorio.

Conservación:
- Basado en EMEG v107.
- No se modificaron credenciales, rutas ni configuración de Firebase.
- No se borran ni sustituyen registros históricos; solo se agrega el PX a los registros con coincidencia exacta normalizada de nombre.
- Se conservan los módulos, el control semanal de SCRAP y el lector.

Importante:
- Los registros históricos que no tengan nombre o cuyo nombre no coincida exactamente no se modifican automáticamente para evitar asignar el PX a la persona equivocada.
- Antes de publicar, conserva un respaldo de los datos actuales.
