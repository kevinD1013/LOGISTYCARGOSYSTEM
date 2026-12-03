# Logisty Cargo System: alcance vigente v1.1

Corrección técnica para la entrega de cuarto trimestre de ADSO. La referencia revisada es `main` en el commit `1e36633`, con el frontend React/Vite y el script de Logisty Cargo. Esta revisión prevalece sobre los apartados indicados abajo cuando describen tecnologías o funciones como si ya estuvieran implementadas. Se conservan los requisitos originales y las propuestas como evidencia del diseño.

## Qué se puede mostrar hoy

La aplicación abre en el navegador con `npm run dev`. **Node.js** ejecuta Vite y las herramientas de desarrollo; **React** construye las pantallas y **Vite** prepara el proyecto para ejecutarlo o compilarlo. Los formularios y cambios de la demostración quedan en `localStorage`, en el mismo navegador. No se comparten entre usuarios reales ni se guardan en MySQL.

- **Cliente:** completa un registro de demostración, crea la solicitud y consulta el estado que muestra el prototipo.
- **Oficina:** revisa las solicitudes y selecciona conductor y vehículo para la asignación de prueba.
- **Conductor:** consulta el servicio asignado, revisa el recorrido y registra avances o novedades en la demostración.

El script **MySQL 8.4** se ejecuta aparte para crear y probar la base de datos. El repositorio no muestra una API de la aplicación que reciba las solicitudes de React y las guarde en esa base. Leaflet muestra un mapa, pero eso no demuestra rastreo GPS continuo entre dispositivos.

## Qué quedó en cada nivel

| Requisito o flujo | Prototipo actual | Evidencia del diseño SQL o trabajo pendiente |
| --- | --- | --- |
| Registro, acceso y roles (`RF-USR-001` a `005`, `SW-FR-001`) | Registro y acceso con datos de demostración; selección de rol. Recuperación muestra un aviso, no envía un correo real. | El esquema tiene usuarios y roles. El control de intentos, el envío de correo, los enlaces de recuperación y la autenticación de servidor se conservan como requisitos pendientes. |
| Solicitudes y cotización (`RF-SOL-001` a `005`, `SW-FR-002/003`) | Se puede crear y consultar una solicitud; la interfaz muestra un estimado de demostración. | El modelo guarda solicitudes, ubicaciones y montos del servicio. No hay una entidad separada que conserve versiones de cotización, expiración y decisiones del cliente. El SQL revisado no agrega un estado de cancelación. Este requisito queda pendiente de implementación y pruebas. |
| Asignación y programación (`RF-PLA-001` a `004`, `SW-FR-004`) | La oficina elige conductor y vehículo; la demostración refleja ese cambio en la pantalla del conductor. | El modelo registra asignaciones. La selección automática, los avisos y el bloqueo de cruces de horarios entre servicios son requisitos de una siguiente integración; evitar filas duplicadas no equivale a controlar horarios. |
| Seguimiento, evidencias y avisos (`RF-SEG-001` a `004`, `SW-FR-005/006`) | Se muestra el recorrido en un mapa y hay acciones de seguimiento operativo. | El diseño guarda ubicaciones, paradas y novedades. No registra una secuencia de coordenadas GPS en vivo; el envío de avisos y el almacenamiento de fotos como evidencia del servicio no están verificados. |
| Pagos, cierre y reportes (`RF-SEG-005`, `SW-FR-007`) | Las pantallas muestran estados y reportes de demostración. | El modelo registra pagos y el estado relacionado. No hay evidencia de cobro por PSE o tarjeta, ni de reportes verificados contra una aplicación conectada a MySQL. |

## Qué corrige esta revisión y por qué

| Documento original | Apartado afectado | Lectura vigente y motivo |
| --- | --- | --- |
| [IEEE v1, especificación del sistema y del software](https://github.com/mahecha200518-hub/LOGISTYCARGOSYSTEM/blob/1e366337242efb9ccf2ef62949d71473b0c1d3e7/DOCUMENTOS/01-requisitos-y-propuesta/03-especificacion-ieee-v1.pdf) | §3.7.2 (p. 17), §4.4 (p. 21) | El motor del esquema entregado es **MySQL**. PostgreSQL quedó como alternativa de diseño. Los servicios de mapas, correo y almacenamiento externo del documento son previsiones, no integraciones entregadas. |
| [IEEE v1](https://github.com/mahecha200518-hub/LOGISTYCARGOSYSTEM/blob/1e366337242efb9ccf2ef62949d71473b0c1d3e7/DOCUMENTOS/01-requisitos-y-propuesta/03-especificacion-ieee-v1.pdf) | §3.4, §3.9, §4.7.2 y §4.7.4 (pp. 15, 18–19 y 23–24) | JWT, GPS continuo, almacenamiento de fotos, cobertura y metas de rendimiento siguen siendo requisitos propuestos. La interfaz actual, el diagrama y el SQL no prueban su aceptación. La mención de bcrypt en el glosario tampoco prueba que se use en la app. |
| [Requisitos funcionales](https://github.com/mahecha200518-hub/LOGISTYCARGOSYSTEM/blob/1e366337242efb9ccf2ef62949d71473b0c1d3e7/DOCUMENTOS/01-requisitos-y-propuesta/02-requisitos-funcionales.docx) | `RF-USR-003/004`, `RF-SOL-002/003/005`, `RF-PLA-002/003` y `RF-SEG-004` | Se conservan los identificadores y los criterios originales. La tabla de esta revisión separa lo demostrable de lo planeado, para no marcar como cumplido un flujo solo por tener una pantalla. |
| [Propuesta Grupo 4](https://github.com/mahecha200518-hub/LOGISTYCARGOSYSTEM/blob/1e366337242efb9ccf2ef62949d71473b0c1d3e7/DOCUMENTOS/01-requisitos-y-propuesta/04-propuesta-tecnica-grupo-4.docx) | §4, opciones y tabla de tecnologías | React/PWA, Express o Django, PostgreSQL y Google Maps describían opciones propuestas. La entrega revisada usa React/Vite, Leaflet y un esquema MySQL aparte; no se confirmó una PWA ni un backend. |
| [Propuesta técnica ampliada v4](https://github.com/mahecha200518-hub/LOGISTYCARGOSYSTEM/blob/1e366337242efb9ccf2ef62949d71473b0c1d3e7/DOCUMENTOS/01-requisitos-y-propuesta/05-propuesta-tecnica-ampliada-v4.docx) | §§3, 6, 7.1–7.2, 9.1 y 18 | Se conserva la estimación original, con su fecha y supuestos, como referencia. PHP/Hostinger se evaluaron en la propuesta; no se encontró un backend PHP funcionando ni evidencia de despliegue en esa infraestructura. No se afirman costos actuales ni una compra. |
| [Validación del prototipo anterior](https://github.com/mahecha200518-hub/LOGISTYCARGOSYSTEM/blob/1e366337242efb9ccf2ef62949d71473b0c1d3e7/DOCUMENTOS/05-validacion-y-pruebas/validacion-del-prototipo.docx) | Descripción del prototipo y §5, cobertura | Corresponde a la versión HTML con Babel Standalone y mapa SVG. Sirve para documentar esa iteración, pero no acredita las pruebas ni el porcentaje de cobertura de la app Vite actual. |

## Evidencia para la versión actual

- **Base:** ejecutar el SQL corregido en una base de prueba vacía y conservar la salida de la importación y de las verificaciones. El [diccionario](../03-base-de-datos/03-diccionario-de-datos.html) y el [diagrama en línea](https://sites.google.com/view/logistycargosystemeerdiagram/full-page-embed) documentan el modelo; no reemplazan esa ejecución.
- **Interfaz:** sobre una copia de prueba, crear una solicitud como cliente, asignarla como oficina y verla como conductor desde el mismo navegador. Registrar por cada paso versión, rol, pasos, resultado esperado, resultado observado y captura. No reutilizar los porcentajes ni las capturas de la versión HTML anterior como si fueran nuevos.
- **Sustentación:** «La app muestra cómo se coordina una mudanza. Node arranca las herramientas, React corre en el navegador y MySQL se prueba aparte. Para conectar ambos queda pendiente una API y sus pruebas».

[Propuesta técnica ampliada v4.1](05-propuesta-tecnica-ampliada-v4-1.docx) · [Cambios y pruebas de la revisión](../README.md)
