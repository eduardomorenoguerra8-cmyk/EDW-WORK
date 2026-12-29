EMEG v126 · GEMELO DIGITAL 2D · LÍNEA CUT

NOVEDAD
- Se agregó el módulo "Gemelo Digital · Línea CUT" al menú de módulos de EMEG.
- Mapa 2D interactivo con 14 estaciones identificadas en el croquis: Líneas hidráulicas, Holder, Cilindro inferior, Cilindro superior, Ruteo, Torque, Parking, USON, Casamiento, Probadoras de fugas 1–4 y Palletizado.
- La distribución representa las estaciones superiores, Casamiento a la izquierda, Área de carros al centro y el conjunto USON → pasillo → cuatro probadoras horizontales → Palletizado en la zona derecha/inferior.
- USON y las probadoras se mantienen próximas, con el pasillo representado de forma compacta.
- Al seleccionar una estación, el panel lateral consulta registros existentes de auditorías, ejecución de técnicos, hallazgos de mantenimiento y Near Miss que coincidan con la estación.
- Los colores se calculan con registros reales: rojo para hallazgos críticos abiertos, amarillo para seguimiento pendiente, verde para registros sin hallazgos abiertos y gris cuando no hay información. No se agregaron porcentajes ficticios ni registros de ejemplo.
- Atajos al abrir los módulos existentes de técnicos, auditorías, mantenimiento y Near Miss.

CONSERVACIÓN
- No se cambió la configuración ni las rutas de Firebase.
- No se modificó el esquema de datos ni se crearon registros nuevos al abrir el gemelo.
- Se conservaron los módulos y recursos existentes del proyecto.
- Se actualizó la versión de caché del Service Worker para que el navegador detecte la nueva versión.

ALCANCE Y VALIDACIÓN
- Esta entrega implementa la primera etapa 2D interactiva; no es todavía un modelo 3D ni está conectada a sensores físicos.
- El plano es una representación inicial basada en el croquis del usuario; las distancias y posiciones finas deberán validarse contra el área real.
- Se validó sintaxis JavaScript y estructura del paquete ZIP. La sincronización debe probarse en el Firebase real del usuario.
