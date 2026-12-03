# Logisty Cargo System

![Logisty Cargo System: gestión de mudanzas](DOCUMENTOS/recursos/portada-logisty-cargo.svg)

**Gestiona una mudanza desde la cotización hasta la entrega.** Logisty Cargo System reúne en un solo lugar la solicitud del cliente, la asignación de vehículos y conductores por parte de la oficina y el seguimiento de cada servicio en ruta.

Somos un equipo de **Análisis y Desarrollo de Software del SENA**. El proyecto parte de una pregunta sencilla: ¿cómo evitar que las direcciones, horarios y novedades de una mudanza queden regados entre llamadas y mensajes?

[Ejecutar el proyecto](#ejecutar-el-proyecto) · [Documentación](DOCUMENTOS/README.md) · [Base de datos](DOCUMENTOS/03-base-de-datos/) · [Guía de pruebas](DOCUMENTOS/05-validacion-y-pruebas/guia-de-pruebas.md)

## Cómo se usa

| Perfil | Qué puede hacer |
| --- | --- |
| **Cliente** | Cotizar, solicitar una mudanza y consultar sus servicios. |
| **Oficina** | Revisar solicitudes y asignar el vehículo y el conductor. |
| **Conductor** | Consultar su recorrido, completar el checklist de carga y reportar novedades. |

> **Estado actual:** prototipo académico en React. La demostración guarda datos en el navegador. El SQL y el modelo de MySQL se entregan aparte y todavía no están conectados a la aplicación. Usa datos ficticios para probarla.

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

## Dónde está cada cosa

- **[`src/`](src/)**: aplicación React, con pantallas por perfil y componentes compartidos.
- **[`public/`](public/)**: imágenes y recursos que usa la aplicación.
- **[`DOCUMENTOS/`](DOCUMENTOS/README.md)**: entregables del proyecto, desde los requisitos hasta la validación.
- **[Cómo aportar](CONTRIBUTING.md)**: pasos para trabajar en una rama y probar los cambios antes de unirlos.

**Equipo del proyecto:** Kevin, Jannys, Juan Sebastián y Santiago.
