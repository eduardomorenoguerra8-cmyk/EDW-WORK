EMEG v116 - MÓDULO NEAR MISS

Se agregó el módulo Near Miss (cuasi accidentes) al menú principal.

Funciones:
- Folio automático NM-AAAAMMDD-###.
- Registro de fecha, área/estación, tipo de riesgo, consecuencia potencial, descripción, acción inmediata, responsable y prioridad.
- Adjuntar hasta 5 fotografías por reporte; se optimizan a JPEG antes de guardarse.
- Vista previa de evidencias y descarga individual o descarga de todas las fotos.
- Estado Abierto/Cerrado con opción de reabrir.
- Resumen de reportes totales, pendientes y cerrados.
- Datos incluidos en el almacenamiento local, respaldo JSON y sincronización general existente con Firebase.

Compatibilidad y conservación:
- Se conserva el proyecto Firebase y la configuración existente.
- No se eliminaron módulos ni registros existentes.
- Los reportes anteriores se inicializan como lista vacía si no existen.

Validación realizada:
- Se comprobó la estructura del ZIP.
- Se ejecutó node --check sobre los scripts JavaScript inline extraídos del HTML; sin errores de sintaxis.

Pendiente de validación real:
- No se probó la carga de fotografías ni la sincronización contra el proyecto Firebase real desde este entorno.
- Las fotografías se guardan como datos optimizados dentro del registro de EMEG; esto puede aumentar el tamaño del respaldo y del documento sincronizado. No se activó ningún servicio de pago ni se modificó la configuración de Firebase.
