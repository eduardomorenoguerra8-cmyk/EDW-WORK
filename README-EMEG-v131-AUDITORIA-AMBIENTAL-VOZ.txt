EMEG v131 - AUDITORIA AMBIENTAL CON CAPTURA DE VOZ

Base: EMEG v130. Se conserva la estructura de la aplicación, módulos existentes y configuración Firebase.

NUEVO
- Auditoría ambiental con siete temas de evaluación basados en la guía ambiental proporcionada.
- Captura de respuesta por dictado del navegador (SpeechRecognition / webkitSpeechRecognition) o escritura manual.
- Sugerencia de calificación 0, 50 o 100 con criterios locales de palabras/conceptos de referencia.
- En Aspectos Ambientales, 100 requiere al menos dos entradas y dos salidas reconocidas.
- Objetivos ambientales se evalúan sin solicitar cifras ni valores numéricos.
- El auditor confirma o modifica cada calificación antes de guardar.
- Se conserva la transcripción de cada respuesta y las calificaciones por tema en el registro de auditoría.

IMPORTANTE
La sugerencia actual es una evaluación local basada en coincidencia de conceptos, no una conexión a un modelo de IA semántico. Por eso el auditor debe revisar y confirmar la calificación. El dictado depende del soporte del navegador y de los permisos del micrófono; si no está disponible, puede usarse el micrófono del teclado o escribir la respuesta.

Los registros se guardan mediante el mecanismo de almacenamiento actual de EMEG, que conserva el flujo existente de respaldo Firebase.
