# Logisty Cargo System

![Logisty Cargo System: gestión de mudanzas](DOCUMENTOS/recursos/portada-logisty-cargo.svg)

Proyecto formativo de **Análisis y Desarrollo de Software · SENA**. Reúne lo que necesita el equipo para solicitar, cotizar y coordinar una mudanza, desde el primer contacto con el cliente hasta la entrega.

[Ejecutar el proyecto](#ejecutar-el-proyecto) · [Documentos de la entrega](DOCUMENTOS/README.md) · [Guía de pruebas](DOCUMENTOS/06_GUIA_DE_PRUEBAS.md) · [Cómo aportar](CONTRIBUTING.md)

## ¿Qué se puede ver?

| Perfil | Recorrido |
| --- | --- |
| **Cliente** | Registrarse, cotizar, solicitar una mudanza y consultar sus servicios. |
| **Oficina / administrador** | Revisar solicitudes y organizar las asignaciones de conductores y vehículos. |
| **Conductor** | Ver el servicio asignado, completar el checklist y reportar novedades del recorrido. |

> La aplicación actual es un prototipo en React. Los cambios de la demo se guardan en el navegador, no en MySQL. El script y el modelo de datos se entregan aparte. No ingreses datos personales ni contraseñas reales.

## Ejecutar el proyecto

Necesitas **Node.js 24** y npm. Si aún no tienes la carpeta, clona la rama de revisión:

~~~bash
git clone --branch organizar-repositorio https://github.com/mahecha200518-hub/LOGISTYCARGOSYSTEM.git
cd LOGISTYCARGOSYSTEM
npm ci
npm run dev
~~~

Abre la dirección que muestra Vite en la terminal. Si ya clonaste el repositorio, cambia a la rama `organizar-repositorio`, actualízala y ejecuta los comandos de npm desde la raíz. No hace falta cargar el SQL para abrir las pantallas.

| Comando | Para qué sirve |
| --- | --- |
| `npm run dev` | Abre la aplicación para desarrollo. |
| `npm run build` | Genera la versión compilada en `dist/`. |
| `npm run preview` | Sirve lo que se compiló en el paso anterior. |
| `npx eslint src` | Revisa el código React sin incluir el prototipo HTML anterior. |

## Mapa rápido

| Ruta | Contenido |
| --- | --- |
| [`src/`](src/) | Aplicación React: pantallas por perfil, componentes compartidos y datos de ejemplo. |
| [`public/`](public/) | Imágenes y otros recursos estáticos de la aplicación. |
| [`DOCUMENTOS/`](DOCUMENTOS/README.md) | Requisitos, análisis, diagramas, base de datos y versiones anteriores del prototipo. |

**Equipo del proyecto:** Kevin, Jannys, Juan Sebastián y José.
