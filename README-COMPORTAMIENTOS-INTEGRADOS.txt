EMEG v96 — Integración de comportamientos

CAMBIO INCLUIDO
- Los comportamientos generados desde Ejecución de técnicos ahora se agregan automáticamente al Historial de comportamientos.
- Se conserva el registro legado en execBehaviors para compatibilidad con el módulo de ejecución.
- Se usa un identificador de origen estable para impedir duplicados al sincronizar Firebase o importar respaldos.
- Los comportamientos de ejecución muestran su origen y un motivo explicativo.
- Los registros antiguos que ya estaban en execBehaviors se migran al historial central al cargar, sincronizar o restaurar un respaldo.

INSTALACIÓN
1. Descarga y conserva una copia de seguridad de tus datos desde EMEG (Exportar datos).
2. Descomprime este ZIP.
3. Sube los archivos conservando la estructura existente del repositorio. El cambio funcional está en EDW-WORK-main/index.html; sw.js actualiza la caché si aplica.
4. No borres Firebase, no cambies la URL de Realtime Database ni elimines otros archivos o módulos.
5. Abre EMEG y prueba con un técnico de prueba: registra 3 días de incumplimiento, confirma que se genera un comportamiento y revisa que aparezca una sola vez en Comportamientos.

NOTAS
- No se ha desplegado ni modificado Firebase desde este paquete.
- No se cambia la regla actual de 3 días de incumplimiento.
- Los registros migrados muestran MININEGOCIO “Sin MININEGOCIO” si el dato original no estaba guardado.
