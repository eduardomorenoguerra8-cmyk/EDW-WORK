EMEG v96 - Alta de técnico durante asignación por fotografía

Cambio incremental:
- Al leer una fotografía y no encontrar el PX en el padrón, EMEG solicita el PX manual.
- Si el PX sigue sin existir, solicita el nombre completo y, opcionalmente, línea/área.
- El alta se agrega al padrón local de técnicos personalizados únicamente cuando se confirma la asignación.
- Si se cancela la confirmación, el comportamiento permanece pendiente y no se guarda el técnico nuevo.
- Se comprueba que el PX no esté duplicado.
- Se guarda el alta junto con el comportamiento mediante el mecanismo existente de guardado/sincronización.

Instalación:
1. Respaldar primero los datos desde EMEG y conservar una copia del repositorio.
2. Sustituir/subir los archivos del ZIP al repositorio existente, sin borrar otros archivos ni cambiar Firebase.
3. Esperar a que GitHub Pages publique y recargar la aplicación.
4. Probar con un comportamiento pendiente cuyo PX no exista en el padrón. Confirmar que el alta se solicita y que, al confirmar, aparece en el padrón.

No se ha desplegado a GitHub ni se ha modificado Firebase desde este paquete. La prueba final debe realizarse en la aplicación publicada.
