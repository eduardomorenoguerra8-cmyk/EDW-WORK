EMEG v117 - GENERADOR DIGITAL DE COMPORTAMIENTOS SBC

Novedad:
- Nuevo formulario para generar reportes digitales de Seguridad Basada en el Comportamiento.
- Campos obligatorios: folio manual (tomado de tarjeta física), fecha, nombre del observado, PX, MININEGOCIO, turno, comportamiento, descripción breve y elaborado por.
- El folio se conserva exactamente como se captura. Si ya existe, se solicita confirmación antes de crear otro registro.
- El registro se agrega al historial de comportamientos existente y se guarda mediante el mecanismo actual de EMEG/Firebase.
- Genera una tarjeta visual SBC con identidad verde/amarilla y encabezado John Deere/EMEG.
- Permite descargar el reporte como PNG o imprimirlo/guardarlo como PDF desde el dispositivo.

Conservación:
- Se parte de EMEG v116; se mantienen el módulo Near Miss, Firebase y los demás módulos.

Validación realizada:
- Sintaxis de los scripts JavaScript inline comprobada con Node.js.
- Estructura ZIP comprobada.

Pendiente de validar en el entorno real:
- Prueba de guardado y sincronización con Firebase.
- Prueba de descarga PNG e impresión PDF en el teléfono Android.
