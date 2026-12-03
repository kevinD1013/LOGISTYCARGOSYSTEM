# Documentación de Logisty Cargo System

Los entregables están ordenados en el mismo recorrido que seguimos al hacer el proyecto: primero entendimos el problema, luego diseñamos los procesos y la base de datos, armamos el prototipo y lo validamos.

| Carpeta | Qué hay dentro |
| --- | --- |
| [**01 · Requisitos y propuesta**](01-requisitos-y-propuesta/) | Entrevista, requisitos, especificación IEEE, propuesta técnica, fichas y comparativas. |
| [**02 · Análisis y diagramas**](02-analisis-y-diagramas/) | Casos de uso, diagramas de clases y despliegue, con archivos editables cuando estaban disponibles. |
| [**03 · Base de datos**](03-base-de-datos/) | [SQL final](03-base-de-datos/01-logisty-cargo-system-final.sql), [normalización](03-base-de-datos/02-normalizacion.xlsx), [diccionario](03-base-de-datos/03-diccionario-de-datos.html) y modelos de Workbench. |
| [**04 · Prototipos**](04-prototipos/) | Prototipos HTML anteriores al proyecto en React: [versión v4 final](04-prototipos/logisty-cargo-v4-final.html) y [versión navegable](04-prototipos/html-navegable/index.html). |
| [**05 · Validación y pruebas**](05-validacion-y-pruebas/) | [Validación del prototipo](05-validacion-y-pruebas/validacion-del-prototipo.docx), [recorrido de prueba](05-validacion-y-pruebas/guia-de-pruebas.md) y pendientes detectados. |
| [**06 · Presentación**](06-presentacion/) | Diapositivas de Logisty Cargo System. |
| [**99 · Archivo histórico**](99-archivo/) | Copias idénticas, versiones anteriores y notas originales. Se conservan para consultar el avance del equipo. |

Desde GitHub puedes descargar los archivos HTML para abrirlos como páginas. Para el prototipo navegable, conserva su carpeta completa: usa CSS, JavaScript e imágenes de esa misma carpeta. Para correr la app actual, usa el [README principal](../README.md#ejecutar-el-proyecto).

## Revisión del SQL y la documentación vigente

El SQL, la normalización y el diccionario se revisaron a partir de la última versión del equipo. Se conservan los entregables anteriores como referencia.

### Archivos de esta revisión

- [SQL corregido](03-base-de-datos/01-logisty-cargo-system-final.sql)
- [Normalización en Excel](03-base-de-datos/02-normalizacion.xlsx)
- [Diccionario de datos](03-base-de-datos/03-diccionario-de-datos.html)
- [Alcance vigente v1.1 y correcciones al IEEE y a los requisitos](01-requisitos-y-propuesta/00-alcance-vigente-v1-1.md)
- [Propuesta técnica ampliada v4.1 (editable)](01-requisitos-y-propuesta/05-propuesta-tecnica-ampliada-v4-1.docx)
- [Diagrama EER en línea](https://sites.google.com/view/logistycargosystemeerdiagram/full-page-embed): coincide en tablas, columnas y relaciones. Para ver las validaciones nuevas consulta el SQL y el diccionario. Los .mwb de 24 tablas de la versión anterior no son fuentes de esta revisión.

### Qué cambió y por qué

| Cambio | Por qué |
| --- | --- |
| Unifiqué mayúsculas de referencias, reparé el nombre partido de una vista y ordené puntos y coma y delimitadores. | El archivo se detenía antes de terminar y algunas referencias solo funcionaban según la configuración del sistema. |
| La rutina y el ejemplo de mantenimiento envían `observaciones`; las demostraciones de escritura terminan en `ROLLBACK`. | La observación era obligatoria. La demostración se puede repetir sin dejar filas extra ni cambiar el estado original. |
| La función de IVA se declaró determinista y sin lectura de tablas. | El cálculo usa solo el valor recibido; en MySQL con registro binario activo ya no impide la importación. |
| La vista de solicitudes muestra una sola fila por solicitud y suma solo los pagos con estado `Pagado`. | Dos pagos no duplican la solicitud y un pago pendiente o rechazado no se cuenta como dinero recibido. |
| Añadí 8 validaciones `CHECK`. Capacidad, volumen, cantidad, orden, pagos, costos y gastos deben ser positivos; la experiencia puede empezar en cero. | La base rechaza los valores incorrectos en vez de guardarlos o maquillarlos. En mantenimiento funciona tanto al insertar como al editar. |
| Añadí 4 restricciones `UNIQUE`: usuario de Conductor, orden de Parada por solicitud y las dos combinaciones de asignación. | Evita perfiles, órdenes y asignaciones repetidas. No reemplaza un control de cruces de horarios entre servicios. |
| Retiré las cuentas con claves fijas y los dos disparadores anteriores. | El costo ya se comprueba con `CHECK`. Un hash directo del SQL no sustituye autenticación segura en el futuro backend; el archivo no crea usuarios de MySQL. |
| Ajusté los conteos, fichas y ejemplos del Excel y el diccionario. | Describen las 30 tablas, 115 columnas, 33 llaves foráneas, 4 vistas, 4 procedimientos, 1 función y 0 disparadores de la revisión. |
| Actualicé el alcance y la propuesta. | La app actual usa React/Vite con `localStorage`; MySQL se prueba aparte. GPS en vivo, correo, cobros y servidor quedan como requisitos o integración pendiente, no como evidencia. |

### Qué se probó

- Importación completa desde cero en **MySQL 8.4.13** con el registro binario activo y nombres de tabla sensibles a mayúsculas. Se probó el SQL revisado, no una base del proyecto en uso.
- **13 pruebas de rechazo** de datos inválidos o duplicados. También se comprobó que un costo negativo falla tanto en un `INSERT` como en un `UPDATE`.
- La vista mantuvo **una fila por solicitud** al agregar varios pagos. Sumó los pagados, ignoró los pendientes y rechazados, y dio cero si no había pagos confirmados.
- IVA de ejemplo: `10000 × 0.19 = 1900`. Las transacciones de demostración no dejaron cambios.
- Se verificaron las fórmulas del Excel y los enlaces internos del diccionario. No se probó un backend conectado a MySQL porque esta versión no lo incluye.

Para repetir la prueba abre el SQL en Workbench y ejecútalo en una **instancia de práctica con una base vacía**. Si ya tienes datos con el mismo nombre, no lo corras encima. Si alguna contraseña de la versión pública anterior se reutilizó fuera de la demo, cámbiala.
