EMEG v100 - Captura de comportamientos por tarjeta física

Cambios:
- Se elimina el formulario de captura manual de comportamientos.
- Se agrega el botón TOMAR FOTO / SUBIR TARJETA.
- Permite seleccionar una fotografía o un PDF (se procesa la primera página del PDF).
- Usa OCR gratuito en el navegador para intentar leer los campos de la tarjeta.
- Muestra los datos detectados para revisión/corrección antes de guardar.
- Busca al técnico por PX en el padrón y permite dar de alta uno nuevo si no existe.
- Los registros nuevos quedan identificados como Tarjeta física en el historial.
- Conserva Firebase, los registros existentes y el audio original de bienvenida.

Nota:
- El OCR carga Tesseract.js y PDF.js desde CDN; se requiere conexión a internet la primera vez.
- La lectura manuscrita puede fallar. Por seguridad, se solicita revisar los datos detectados antes de guardar.
- No se guarda el archivo de la tarjeta en Firebase; se guarda el texto OCR y los datos confirmados.
- No se han modificado ni borrado los registros históricos.
