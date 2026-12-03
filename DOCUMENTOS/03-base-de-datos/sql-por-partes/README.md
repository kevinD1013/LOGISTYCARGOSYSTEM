# SQL por partes | Logisty Cargo System

Para instalar en una base nueva, usa el [SQL completo](../01-logisty-cargo-system-final.sql). Esta carpeta es para mostrar el mismo trabajo por etapas en la sustentación. No tienes que ejecutar las dos versiones.

## Orden en MySQL Workbench

Abre y ejecuta los archivos del 01 al 06, en la misma conexión de práctica y sin seleccionar solo una parte del archivo. El 01 crea una base aparte llamada `Logisty_Cargo_Sustentacion`. Si ya existe, no vuelvas a cargar las tablas ni los datos encima: usa otra conexión de práctica o cambia ese nombre en los seis archivos. No se borra ninguna base.

| Archivo | Qué mostrar |
| --- | --- |
| [01. Tablas y relaciones](01-tablas-y-relaciones.sql) | En `Solicitud`, muestra el ID propio y las llaves que apuntan al cliente, al origen y al destino. |
| [02. Datos de prueba](02-datos-de-prueba.sql) | Muestra por qué primero se llenan los catálogos y después se registra la solicitud. |
| [03. Consultas](03-consultas.sql) | Abre la consulta 2: sigue la solicitud #1 desde cliente y ruta hasta vehículo y conductor. |
| [04. Vistas](04-vistas.sql) | Muestra el resumen de la solicitud. La vista solo suma pagos que quedaron como `Pagado`. |
| [05. Procedimientos](05-procedimientos.sql) | Ejecuta la llamada por placa `LJU787` para mostrar el historial de taller. |
| [06. Función y transacción](06-funcion-y-transaccion.sql) | Muestra el IVA de 10.000 (1.900) y cómo `ROLLBACK` deshace los cambios de la prueba. |

## Qué decir en la demo

1. “La solicitud #1 guarda los ID del cliente y de las direcciones. Con un `JOIN` puedo mostrar los nombres y las direcciones en vez de dejar solo números”.
2. “La consulta 2 muestra a Andrea como cliente, a Camilo como conductor y el vehículo de placa LJU787. Uso `LEFT JOIN` para que la solicitud siga apareciendo aunque todavía no tenga vehículo o pago”.
3. “La vista me evita escribir otra vez la consulta del resumen. El procedimiento recibe un dato, en este caso la placa, para buscar un historial específico”.
4. “La función calcula solo el IVA. La transacción me deja probar un cambio de estado y un mantenimiento, y con `ROLLBACK` los deshago”.

La demo muestra cómo funciona la base en MySQL. No demuestra una conexión entre la aplicación y la base de datos.
