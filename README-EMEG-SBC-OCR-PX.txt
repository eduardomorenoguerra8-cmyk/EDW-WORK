EMEG v96 - Lector de formato SBC y asignación por PX

Esta actualización es incremental y conserva la estructura de EMEG, Firebase, el almacenamiento local y los módulos existentes.

Cambios:
- El botón ASIGNAR · FOTO abre cámara/galería.
- OCR gratuito Tesseract.js lee el formato SBC.
- Busca el PX detectado en el padrón de técnicos y recupera el nombre completo.
- Antes de asignar muestra una confirmación con PX, nombre completo, nombre escrito, folio, fecha, hora, MNA, turno, comportamiento, descripción y observador.
- Guarda los campos extraídos en el mismo registro de comportamiento y marca el registro como asignado.
- La fotografía no se almacena en Firebase; se conserva el texto OCR y los campos extraídos.
- El historial muestra folio SBC, turno y observador.

Instalación:
1. Descarga y descomprime el ZIP.
2. Sube el contenido de EDW-WORK-main a la misma ubicación de tu repositorio, reemplazando los archivos con el mismo nombre. No borres otros archivos del repositorio.
3. Publica los cambios de GitHub Pages.
4. En el teléfono, recarga EMEG. Si sigue mostrando la versión anterior, cierra la pestaña y vuelve a abrirla para que el nuevo caché del service worker se instale.

Notas:
- El OCR requiere internet para cargar Tesseract.js y los datos de idioma la primera vez.
- La lectura manuscrita puede equivocarse. El PX/nombre completo debe revisarse antes de confirmar.
- Si el PX no se lee, EMEG solicita capturarlo manualmente y lo busca en el padrón.
- No se ha desplegado a Firebase ni publicado en GitHub desde este entorno.
- Haz un respaldo desde EMEG antes de reemplazar archivos.
