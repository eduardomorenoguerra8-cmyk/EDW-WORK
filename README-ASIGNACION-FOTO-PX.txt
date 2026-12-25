ACTUALIZACIÓN EMEG — ASIGNACIÓN DE COMPORTAMIENTOS CON FOTO Y PX

Incluye una cola “Comportamientos por asignar” para comportamientos creados manualmente o desde Ejecución de técnicos. El botón ASIGNAR · FOTO solicita una imagen del formato, utiliza OCR gratuito en el navegador (Tesseract.js cargado desde CDN) para leer el PX y busca el nombre completo en el padrón de EMEG. El PX es la clave principal; si no se identifica automáticamente, permite escribirlo para buscarlo. Antes de guardar pide confirmación.

Al confirmar actualiza el registro existente a assignmentStatus=assigned, guarda el nombre completo, PX y texto OCR acotado. No almacena la fotografía ni crea un segundo comportamiento. Los registros anteriores sin estado se consideran pendientes. El contador del Dashboard muestra solo pendientes.

IMPORTANTE: el OCR depende de conexión a internet para cargar Tesseract.js/idiomas la primera vez y puede equivocarse. La pantalla pide confirmación; revisar el PX antes de confirmar. Esta versión no se ha desplegado a Firebase ni GitHub. Probar primero en una copia/respaldo.

Instalación: reemplazar únicamente EDW-WORK-main/index.html por el archivo incluido, manteniendo los demás archivos del repositorio.
