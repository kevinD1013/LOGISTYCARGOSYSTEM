# Guía rápida para probar el prototipo

Haz el recorrido en el **mismo navegador y en la misma dirección local** para que las acciones de la demo compartan datos. Usa una cuenta de cliente ficticia. Para Oficina y Conductor, usa las cuentas de demostración que maneja el equipo; no compartas claves reales.

| Paso | Acción | Qué debería pasar |
| --- | --- | --- |
| 1 · Cliente | Entra a **Regístrate aquí**, crea una cuenta de prueba e inicia sesión. | Abre el panel de cliente. |
| 2 · Cliente | Solicita una mudanza y consulta **Mis servicios**. | La solicitud nueva aparece en el listado. |
| 3 · Oficina | Cierra sesión e ingresa como Oficina. Abre **Servicios** y luego **Asignaciones**. | Puedes revisar los servicios y escoger el conductor y el vehículo de una asignación. |
| 4 · Conductor | Entra con el conductor de la prueba y busca el servicio asignado. Revisa la parada y el checklist. | Se pueden abrir las pantallas del servicio y consultar su información. |
| 5 · Cliente | Vuelve a iniciar sesión y revisa **Seguimiento**. | Puedes consultar el estado que muestra el prototipo para el servicio. |

Guarda una captura si un resultado no coincide. Anota el rol, la pantalla y qué clic lo produjo. Para repetir desde cero sin borrar datos de tu navegador habitual, usa una ventana privada nueva.

## Pendientes detectados en esta rama

- **Logo:** el inicio de sesión y dos barras de navegación solicitan `/imagenes/LOGO.jpg`, pero el recurso guardado es `LOGO.png`. Conviene unificar la ruta en un commit aparte.
- **Revisión de código:** `npx eslint src` pasa. `npm run lint` también revisa el prototipo anterior y marca cuatro usos de `Alpine` sin declarar en esos archivos. Conviene separar ese chequeo del de React cuando el equipo revise la configuración.
- **Evidencias:** si el equipo ya tiene pruebas de Selenium o el enlace al Figma definitivo, agrégalos al índice para que no se pierdan.
- **Integración:** el SQL final y el modelo ya están en el repositorio. No se encontró aquí un servidor/API que conecte React con MySQL. Para pasar de demo a aplicación compartida, queda implementar esa conexión y manejar las cuentas en el servidor.
