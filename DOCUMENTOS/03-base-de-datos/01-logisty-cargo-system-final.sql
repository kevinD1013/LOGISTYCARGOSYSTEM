-- LOGISTY CARGO SYSTEM | MySQL 8.0.16 o posterior
-- Ejecuta este archivo una sola vez en una base nueva de práctica.
-- Si Logisty_Cargo_System ya existe, no ejecutes sobre ella: usa otra instancia
-- de pruebas o cambia el nombre en CREATE DATABASE y USE. El script no borra datos.
create database Logisty_Cargo_System character set utf8mb4 collate utf8mb4_0900_ai_ci;
use Logisty_Cargo_System;

-- 1. Catálogos de usuarios y vehículos
-- Aquí van las opciones que se repiten, como roles, tipos de documento y estados.
-- Las demás tablas guardan el ID de la opción, no su nombre cada vez.

create table Rol (
    id_rol int primary key auto_increment,
    nombre_rol varchar(30) not null unique
);

create table Estado_cuenta (
    id_estado_cuenta int primary key auto_increment,
    nombre_estado_cuenta varchar(30) not null unique
);

create table Tipo_Documento (
    id_tipo_documento int primary key auto_increment,
    nombre_tipo_documento varchar(30) not null unique
);

create table Estado_Servicio (
    id_estado_servicio int primary key auto_increment,
    nombre_estado_servicio varchar(30) not null unique
);

create table Tipo_vehiculo (
    id_tipo_vehiculo int primary key auto_increment,
    nombre_tipo varchar(50) not null unique
);

create table Estado_Vehiculo (
    id_estado_vehiculo int primary key auto_increment,
    nombre_estado_vehiculo varchar(50) not null unique
);

-- 2. Catálogos de operaciones y logística
-- Definen las opciones para ciudades, propiedades, objetos, paradas y pagos.

create table Ciudad (
    id_ciudad int primary key auto_increment,
    nombre_ciudad varchar(50) not null unique
);

create table Tipo_Propiedad (
    id_tipo_propiedad int primary key auto_increment,
    nombre_tipo_propiedad varchar(30) not null unique
);

create table Categoria_Objeto (
    id_categoria_objeto int primary key auto_increment,
    nombre_categoria varchar(50) not null unique
);

create table Tipo_Parada (
    id_tipo_parada int primary key auto_increment,
    nombre_tipo_parada varchar(30) not null unique
);

create table Metodo_Pago (
    id_metodo_pago int primary key auto_increment,
    nombre_metodo varchar(30) not null unique
);

create table Estado_Pago (
    id_estado_pago int primary key auto_increment,
    nombre_estado_pago varchar(30) not null unique
);

-- 3. Catálogos de conductores y novedades
-- Separan la categoría de la licencia, el papel en el viaje y el tipo de novedad.

create table Categoria_Licencia (
    id_categoria_licencia int primary key auto_increment,
    nombre_categoria varchar(10) not null unique
);

create table Rol_Conductor_Viaje (
    id_rol_conductor_viaje int primary key auto_increment,
    nombre_rol_viaje varchar(30) not null unique
);

create table Tipo_Novedad (
    id_tipo_novedad int primary key auto_increment,
    nombre_tipo_novedad varchar(50) not null unique
);

-- 4. Catálogos de mantenimiento y gastos
-- Separan el tipo de trabajo de taller del tipo de gasto de una mudanza.

create table Tipo_Mantenimiento (
    id_tipo_mantenimiento int primary key auto_increment,
    nombre_tipo_mantenimiento varchar(30) not null unique
);

create table Tipo_Gasto (
    id_tipo_gasto int primary key auto_increment,
    nombre_tipo_gasto varchar(50) not null unique
);

-- Usuarios y vehículos
-- La llave primaria (PK) identifica cada fila. La llave foránea (FK) la enlaza con otra tabla.

-- Usuario guarda la cuenta y el contacto; UNIQUE evita repetir documento y correo.
create table Usuario (
    id_usuario int primary key auto_increment,
    nombre varchar(50) not null,
    apellido varchar(50) not null,
    documento varchar(20) not null unique,
    correo varchar(100) not null unique,
    password_hash varchar(255) not null,
    telefono varchar(20) not null,
    id_rol int not null,
    id_estado_cuenta int not null,
    id_tipo_documento int not null,
    fecha_registro datetime default current_timestamp,

    foreign key (id_rol) -- llave foranea que va directamente a Rol y nos dice que rol es el que va a ingresar
    references Rol(id_rol),

    foreign key (id_estado_cuenta) -- llave foranea que va con el estado de la cuenta y nos dice si esta activa o no
    references Estado_cuenta(id_estado_cuenta),

    foreign key (id_tipo_documento) -- llave foranea que nos cuenta que tipo de documento tiene el usuario o la cuenta
    references Tipo_Documento(id_tipo_documento)
);

-- Vehiculo es la ficha de cada unidad de la flota: placa única y capacidad mayor que cero.
create table Vehiculo (
    id_vehiculo int primary key auto_increment,
    placa varchar(10) not null unique,
    marca varchar(50) not null,
    modelo varchar(50) not null,
    capacidad_m3 decimal(5,2) not null,
    id_tipo_vehiculo int not null,
    id_estado_vehiculo int not null,

    constraint chk_vehiculo_capacidad check (capacidad_m3 > 0),

    foreign key (id_tipo_vehiculo) -- llave foranea que va directamente a que tipo de vehiculo es
    references Tipo_vehiculo(id_tipo_vehiculo),

    foreign key (id_estado_vehiculo) -- llave foranea que va directamente a que estado se encuentra el vehiculo si activo en reparacion etc
    references Estado_Vehiculo(id_estado_vehiculo)
);

-- La solicitud y todo lo que se registra para la mudanza

-- Ubicacion guarda una dirección que se puede usar como origen, destino o parada.
create table Ubicacion (
    id_ubicacion int primary key auto_increment,
    direccion varchar(100) not null,
    piso_apto varchar(20),
    id_ciudad int not null,
    id_tipo_propiedad int not null,

    foreign key (id_ciudad) -- llave foranea que va al catalogo de ciudades para saber exactamente la ciudad
    references Ciudad(id_ciudad),

    foreign key (id_tipo_propiedad) -- llave foranea que nos dice si es casa apartamento u oficina
    references Tipo_Propiedad(id_tipo_propiedad)
);

-- Solicitud conecta al cliente con una ubicación de origen, otra de destino y el estado del servicio.
create table Solicitud (
    id_solicitud int primary key auto_increment,
    id_usuario int not null,
    id_ubicacion_origen int not null,
    id_ubicacion_destino int not null,
    id_estado_servicio int not null,
    volumen_m3 decimal(5,2) not null,
    fecha_deseada date not null,
    observaciones varchar(255),

    constraint chk_solicitud_volumen check (volumen_m3 > 0),

    foreign key (id_usuario) -- llave foranea que va directamente al usuario que esta pidiendo el servicio de mudanza
    references Usuario(id_usuario),

    foreign key (id_ubicacion_origen) -- llave foranea que nos dice de donde va a salir la mudanza o la carga
    references Ubicacion(id_ubicacion),

    foreign key (id_ubicacion_destino) -- llave foranea que nos dice a donde tiene que llegar la mudanza
    references Ubicacion(id_ubicacion),

    foreign key (id_estado_servicio) -- llave foranea que va con el estado del servicio si esta registrado programado etc
    references Estado_Servicio(id_estado_servicio)
);

-- Cada fila del inventario indica qué objeto se lleva y cuántas unidades hay.
create table Inventario_objeto (
    id_objeto int primary key auto_increment,
    id_solicitud int not null,
    nombre_objeto varchar(50) not null,
    cantidad int not null,
    descripcion varchar(100),
    id_categoria_objeto int not null,

    constraint chk_inventario_cantidad check (cantidad > 0),

    foreign key (id_solicitud) -- llave foranea que nos dice a que solicitud o mudanza pertenece este objeto
    references Solicitud(id_solicitud),

    foreign key (id_categoria_objeto) -- llave foranea que clasifica si es mueble electrodomestico etc
    references Categoria_Objeto(id_categoria_objeto)
);

-- Esta tabla une una solicitud con un vehículo sin repetir la misma pareja.
create table asignacion_vehiculo (
    id_asignacion int primary key auto_increment,
    id_solicitud int not null,
    id_vehiculo int not null,
    fecha_asignacion datetime,
    observaciones_asignacion varchar(200),

    constraint uq_asignacion_solicitud_vehiculo unique (id_solicitud, id_vehiculo),

    foreign key (id_solicitud) -- llave foranea que relaciona la solicitud con el carro asignado
    references Solicitud(id_solicitud),

    foreign key (id_vehiculo) -- llave foranea que nos dice cual camion se va a mandar a ese viaje
    references Vehiculo(id_vehiculo)
);

-- numero_orden marca la secuencia: una mudanza no puede tener dos paradas con el mismo número.
create table Parada (
    id_parada int primary key auto_increment,
    id_solicitud int not null,
    id_ubicacion int not null,
    numero_orden int not null,
    id_tipo_parada int not null,

    constraint chk_parada_orden check (numero_orden > 0),
    constraint uq_parada_solicitud_orden unique (id_solicitud, numero_orden),

    foreign key (id_solicitud) -- llave foranea que nos dice en cual viaje se hace la parada
    references Solicitud(id_solicitud),

    foreign key (id_ubicacion) -- llave foranea que indica la direccion exacta de la parada
    references Ubicacion(id_ubicacion),

    foreign key (id_tipo_parada) -- llave foranea que va al catalogo del tipo de parada
    references Tipo_Parada(id_tipo_parada)
);

-- Pago registra el monto, el método y el estado del pago de una solicitud.
create table Pago (
    id_pago int primary key auto_increment,
    id_solicitud int not null,
    monto_total decimal(10,2) not null,
    id_metodo_pago int not null,
    id_estado_pago int not null,
    fecha_pago datetime,

    constraint chk_pago_monto check (monto_total > 0),

    foreign key (id_solicitud) -- llave foranea que nos dice a cual solicitud de mudanza pertenece este pago
    references Solicitud(id_solicitud),

    foreign key (id_metodo_pago) -- llave foranea que indica si se pago en efectivo transferencia etc
    references Metodo_Pago(id_metodo_pago),

    foreign key (id_estado_pago) -- llave foranea que nos dice si el pago esta pendiente o completado
    references Estado_Pago(id_estado_pago)
);

-- Quién va en el viaje y qué novedades se registran

-- Conductor agrega los datos de licencia a Usuario sin volver a guardar su nombre o teléfono.
create table Conductor (
    id_conductor int primary key auto_increment,
    id_usuario int not null,
    licencia_conduccion varchar(20) not null unique,
    id_categoria_licencia int not null,
    anos_experiencia int not null,

    constraint uq_conductor_usuario unique (id_usuario),
    constraint chk_conductor_experiencia check (anos_experiencia >= 0),

    foreign key (id_usuario) -- llave foranea que conecta directamente con la tabla usuario para saber los datos de la persona
    references Usuario(id_usuario),

    foreign key (id_categoria_licencia) -- llave foranea que indica el tipo de licencia del conductor
    references Categoria_Licencia(id_categoria_licencia)
);

-- El conductor se enlaza a la asignación del vehículo para saber en qué unidad va y cuál es su papel.
create table Asignacion_conductor (
    id_asignacion_conductor int primary key auto_increment,
    id_conductor int not null,
    id_asignacion int not null,
    id_rol_conductor_viaje int not null,
    fecha_asignacion datetime default current_timestamp,

    constraint uq_asignacion_conductor unique (id_conductor, id_asignacion),

    foreign key (id_conductor) -- llave foranea que nos dice que chofer va a manejar en ese viaje
    references Conductor(id_conductor),

    foreign key (id_asignacion) -- llave foranea que conecta con la asignacion del vehiculo para saber en que carro va
    references asignacion_vehiculo(id_asignacion),

    foreign key (id_rol_conductor_viaje) -- llave foranea que define si va como chofer principal o auxiliar
    references Rol_Conductor_Viaje(id_rol_conductor_viaje)
);

-- La novedad indica qué pasó, en qué solicitud y quién la reportó.
create table novedad_incidencia (
    id_novedad int primary key auto_increment,
    id_solicitud int not null,
    id_conductor int not null,
    id_tipo_novedad int not null,
    descripcion varchar(255) not null,
    fecha_registro datetime default current_timestamp,

    foreign key (id_solicitud) -- llave foranea que nos dice en cual mudanza ocurrio el problema o la novedad
    references Solicitud(id_solicitud),

    foreign key (id_conductor) -- llave foranea que nos muestra que chofer fue el que reporto la incidencia
    references Conductor(id_conductor),

    foreign key (id_tipo_novedad) -- llave foranea que nos dice que tipo de inconveniente paso en la ruta
    references Tipo_Novedad(id_tipo_novedad)
);

-- Costos de taller y de operación

-- Mantenimiento guarda el historial de cada vehículo. CHECK exige que el costo sea mayor que cero.
create table Mantenimiento (
    id_mantenimiento int primary key auto_increment,
    id_vehiculo int not null,
    id_tipo_mantenimiento int not null,
    costo decimal(10,2) not null,
    fecha_mantenimiento date not null,
    observaciones varchar(255) not null,

    constraint chk_mantenimiento_costo check (costo > 0),

    foreign key (id_vehiculo) -- llave foranea que nos dice a que camion de la empresa se le hizo el arreglo o revision
    references Vehiculo(id_vehiculo),

    foreign key (id_tipo_mantenimiento) -- llave foranea que indica si el arreglo fue preventivo o correctivo
    references Tipo_Mantenimiento(id_tipo_mantenimiento)
);

-- Gasto_viaje registra gastos de una solicitud, como combustible o peajes, separados de los del taller.
create table Gasto_viaje (
    id_gasto int primary key auto_increment,
    id_solicitud int not null,
    id_tipo_gasto int not null,
    monto decimal(10,2) not null,
    fecha_gasto datetime default current_timestamp,
    descripcion varchar(255),

    constraint chk_gasto_monto check (monto > 0),

    foreign key (id_solicitud) -- llave foranea que nos muestra a que viaje o mudanza pertenece este gasto
    references Solicitud(id_solicitud),

    foreign key (id_tipo_gasto) -- llave foranea que nos dice si el gasto fue peaje combustible o viaticos
    references Tipo_Gasto(id_tipo_gasto)
);

-- Datos de práctica (DML)
-- Primero insertamos los catálogos, porque las demás tablas necesitan que esos ID ya existan.

insert into Rol (nombre_rol) values
('cliente'),
('conductor'),
('administrador'),
('auxiliar');

insert into Estado_cuenta (nombre_estado_cuenta) values
('activo'),
('inactivo');

insert into Tipo_Documento (nombre_tipo_documento) values
('CC'),
('TI'),
('CE');

insert into Estado_Servicio (nombre_estado_servicio) values
('registrado'),
('cotizado'),
('programado'),
('completado');

insert into Tipo_vehiculo (nombre_tipo) values
('camion mediano'),
('furgon pequeño');

insert into Estado_Vehiculo (nombre_estado_vehiculo) values
('disponible'),
('en_servicio'),
('mantenimiento');

insert into Ciudad (nombre_ciudad) values
('Bogotá'),
('Medellín'),
('Cali');

insert into Tipo_Propiedad (nombre_tipo_propiedad) values
('Apartamento'),
('Oficina'),
('Casa');

insert into Categoria_Objeto (nombre_categoria) values
('Muebles'),
('Electrodomésticos'),
('Frágil');

insert into Tipo_Parada (nombre_tipo_parada) values
('entrega_parcial'),
('carga_parcial');

insert into Metodo_Pago (nombre_metodo) values
('Efectivo'),
('Transferencia'),
('Tarjeta de Crédito');

insert into Estado_Pago (nombre_estado_pago) values
('Pendiente'),
('Pagado'),
('Rechazado');

insert into Categoria_Licencia (nombre_categoria) values
('B1'),
('C1'),
('C2'),
('C3');

insert into Rol_Conductor_Viaje (nombre_rol_viaje) values
('Principal'),
('Auxiliar'),
('Copiloto');

insert into Tipo_Novedad (nombre_tipo_novedad) values
('Retraso vial'),
('Falla mecánica'),
('Accidente');

insert into Tipo_Mantenimiento (nombre_tipo_mantenimiento) values
('Preventivo'),
('Correctivo');

insert into Tipo_Gasto (nombre_tipo_gasto) values
('Peaje'),
('Combustible'),
('Viáticos');

-- Ahora se cargan los ejemplos siguiendo las relaciones entre las tablas.

-- Estos usuarios sirven para relacionar datos de prueba; no permiten iniciar sesión.
insert into Usuario (nombre, apellido, documento, correo, password_hash, telefono, id_rol, id_estado_cuenta, id_tipo_documento) values
('Andrea', 'Ejemplo', 'DEMO-001', 'cliente@example.invalid', '!SIN_ACCESO!', '0000000001', 1, 1, 1),
('Camilo', 'Ejemplo', 'DEMO-002', 'conductor@example.invalid', '!SIN_ACCESO!', '0000000002', 2, 1, 1);

insert into Vehiculo (placa, marca, modelo, capacidad_m3, id_tipo_vehiculo, id_estado_vehiculo) values
('LJU787', 'Chevrolet', 'NPR', 23.00, 2, 1);

insert into Ubicacion (direccion, piso_apto, id_ciudad, id_tipo_propiedad) values
('Calle 134D # 55-20', 'Piso 3, Apto 302', 1, 1),
('Carrera 7 # 45-12', 'Oficina 501', 1, 2);

insert into Solicitud (id_usuario, id_ubicacion_origen, id_ubicacion_destino, id_estado_servicio, volumen_m3, fecha_deseada, observaciones) values
(1, 1, 2, 1, 15.00, '2026-05-15', 'Mudanza familiar completa, objetos frágiles en caja 3.');

insert into Inventario_objeto (id_solicitud, nombre_objeto, cantidad, descripcion, id_categoria_objeto) values
(1, 'Cama doble', 1, 'Madera oscura, desarmada', 1),
(1, 'Nevera', 1, 'Nevera 300L color gris', 2);

insert into asignacion_vehiculo (id_solicitud, id_vehiculo, fecha_asignacion, observaciones_asignacion) values
(1, 1, '2026-05-10 08:30:00', 'Asignado chofer principal y auxiliar.');

insert into Parada (id_solicitud, id_ubicacion, numero_orden, id_tipo_parada) values
(1, 2, 1, 1);

insert into Pago (id_solicitud, monto_total, id_metodo_pago, id_estado_pago, fecha_pago) values
(1, 450000.00, 2, 2, '2026-05-10 09:00:00');

insert into Conductor (id_usuario, licencia_conduccion, id_categoria_licencia, anos_experiencia) values
(2, 'LIC-987654321', 3, 8);

insert into Asignacion_conductor (id_conductor, id_asignacion, id_rol_conductor_viaje) values
(1, 1, 1);

insert into novedad_incidencia (id_solicitud, id_conductor, id_tipo_novedad, descripcion) values
(1, 1, 1, 'Tráfico pesado en la Autopista Norte por incidente menor, retraso estimado de 20 minutos.');

insert into Mantenimiento (id_vehiculo, id_tipo_mantenimiento, costo, fecha_mantenimiento, observaciones) values
(1, 1, 350000.00, '2026-03-10', 'Cambio de pastillas de freno delanteras y revisión de niveles.');

insert into Gasto_viaje (id_solicitud, id_tipo_gasto, monto, descripcion) values
(1, 1, 45000.00, 'Peaje Autopista Norte - Trayecto ida y vuelta.'),
(1, 2, 120000.00, 'Tanqueo de emergencia durante la ruta.');

-- Consultas de práctica
-- Para exponer, empieza con la solicitud #1: sigue al cliente, la ruta, el vehículo y el conductor.

-- Consulta 1: muestra el nombre del rol, el estado y el tipo de documento en vez de solo los ID.
select u.nombre,
    u.apellido,
    u.documento,
    u.correo,
    r.nombre_rol,
    est.nombre_estado_cuenta,
    tip.nombre_tipo_documento
from Usuario u
inner join Rol r on u.id_rol = r.id_rol
inner join Estado_cuenta est on u.id_estado_cuenta = est.id_estado_cuenta
inner join Tipo_Documento tip on u.id_tipo_documento = tip.id_tipo_documento;

-- Consulta 2: INNER JOIN une los datos requeridos; LEFT JOIN conserva la solicitud aunque falten asignaciones, novedades o pagos.
-- Si hay varios registros relacionados, el detalle puede mostrar más de una fila para la misma solicitud.
select
    s.id_solicitud,
    concat(u_cli.nombre, ' ', u_cli.apellido) as cliente,
    uo.direccion as origen,
    ciu_o.nombre_ciudad as ciudad_origen,
    ud.direccion as destino,
    ciu_d.nombre_ciudad as ciudad_destino,
    v.placa as vehiculo_asignado,
    concat(u_cond.nombre, ' ', u_cond.apellido) as conductor_a_cargo,
    rcv.nombre_rol_viaje as rol_en_viaje,
    es.nombre_estado_servicio as estado_servicio,
    tn.nombre_tipo_novedad as tipo_novedad,
    ni.descripcion as detalle_novedad,
    p.monto_total,
    ep.nombre_estado_pago as estado_pago
from Solicitud s
inner join Usuario u_cli on s.id_usuario = u_cli.id_usuario
inner join Ubicacion uo on s.id_ubicacion_origen = uo.id_ubicacion
inner join Ciudad ciu_o on uo.id_ciudad = ciu_o.id_ciudad
inner join Ubicacion ud on s.id_ubicacion_destino = ud.id_ubicacion
inner join Ciudad ciu_d on ud.id_ciudad = ciu_d.id_ciudad
inner join Estado_Servicio es on s.id_estado_servicio = es.id_estado_servicio
left join asignacion_vehiculo av on s.id_solicitud = av.id_solicitud
left join Vehiculo v on av.id_vehiculo = v.id_vehiculo
left join Asignacion_conductor ac on av.id_asignacion = ac.id_asignacion
left join Rol_Conductor_Viaje rcv on ac.id_rol_conductor_viaje = rcv.id_rol_conductor_viaje
left join Conductor c on ac.id_conductor = c.id_conductor
left join Usuario u_cond on c.id_usuario = u_cond.id_usuario
left join novedad_incidencia ni on s.id_solicitud = ni.id_solicitud
left join Tipo_Novedad tn on ni.id_tipo_novedad = tn.id_tipo_novedad
left join Pago p on s.id_solicitud = p.id_solicitud
left join Estado_Pago ep on p.id_estado_pago = ep.id_estado_pago
where s.id_solicitud = 1;

-- Consulta 3: UNION ALL reúne gastos de taller y de viaje sin sumar ni eliminar filas.
select
    'Mantenimiento de Vehículo' as tipo_costo,
    v.placa as referencia,
    tm.nombre_tipo_mantenimiento as detalle,
    m.costo as valor_total,
    m.fecha_mantenimiento as fecha
from Mantenimiento m
inner join Vehiculo v on m.id_vehiculo = v.id_vehiculo
inner join Tipo_Mantenimiento tm on m.id_tipo_mantenimiento = tm.id_tipo_mantenimiento

union all

select
    'Gasto Operativo de Viaje' as tipo_costo,
    concat('Solicitud #', g.id_solicitud) as referencia,
    tg.nombre_tipo_gasto as detalle,
    g.monto as valor_total,
    g.fecha_gasto as fecha
from Gasto_viaje g
inner join Tipo_Gasto tg on g.id_tipo_gasto = tg.id_tipo_gasto;

-- 5. Vistas para reportes
-- Una vista guarda la consulta, no una copia aparte de los datos.

-- Vista 1: resume la solicitud. Suma solo pagos con estado Pagado y muestra cero si todavía no hay ninguno.

create view vista_solicitudes_resumen as
select
    s.id_solicitud,
    u.id_usuario,
    concat(u.nombre, ' ', u.apellido) as cliente,
    ou.direccion as origen,
    ciu_o.nombre_ciudad as ciudad_origen,
    ubi.direccion as destino,
    ciu_d.nombre_ciudad as ciudad_destino,
    es.nombre_estado_servicio as estado_servicio,
    coalesce(p.monto_total, 0.00) as monto_total
from Solicitud s
inner join Usuario u on s.id_usuario = u.id_usuario
inner join Ubicacion ou on s.id_ubicacion_origen = ou.id_ubicacion
inner join Ciudad ciu_o on ou.id_ciudad = ciu_o.id_ciudad
inner join Ubicacion ubi on s.id_ubicacion_destino = ubi.id_ubicacion
inner join Ciudad ciu_d on ubi.id_ciudad = ciu_d.id_ciudad
inner join Estado_Servicio es on s.id_estado_servicio = es.id_estado_servicio
left join (
    select p.id_solicitud, sum(p.monto_total) as monto_total
    from Pago p
    inner join Estado_Pago ep on p.id_estado_pago = ep.id_estado_pago
    where ep.nombre_estado_pago = 'Pagado'
    group by p.id_solicitud
) p on s.id_solicitud = p.id_solicitud;

select * from vista_solicitudes_resumen;

-- Vista 2: reúne datos de contacto de Usuario con la licencia y la experiencia de Conductor.

create view informacion_contacto_conductor as select

	c.id_conductor,
    concat(u.nombre, ' ' , u.apellido) as conductor,
    u.documento as documento,
    u.telefono as telefono,
    c.licencia_conduccion as licencia,
    cl.nombre_categoria as categoria,
    concat(c.anos_experiencia, ' años')  as experiencia
        from Conductor c
    inner join Usuario u on c.id_usuario = u.id_usuario
    inner join Categoria_Licencia cl on c.id_categoria_licencia = cl.id_categoria_licencia;

select * from informacion_contacto_conductor;

-- Vista 3: lista juntos los gastos del taller y los del viaje. Cada gasto queda en una fila.

create view  consolidado_gastos_taller_viaje as select
	'mantenimiento' as origen_gasto,
	v.placa as referencia,
    tm.nombre_tipo_mantenimiento as 'detalle gasto',
    m.costo as 'valor total',
    m.fecha_mantenimiento as 'fecha mantenimiento'
    from Mantenimiento m
    inner join Vehiculo v on m.id_vehiculo = v.id_vehiculo
    inner join Tipo_Mantenimiento tm on m.id_tipo_mantenimiento = tm.id_tipo_mantenimiento

    union all

    select
    'Operación de Viaje' AS origen_gasto,
    CONCAT('Solicitud #', g.id_solicitud) AS referencia,
    tg.nombre_tipo_gasto AS detalle_gasto,
    g.monto AS valor_total,
    g.fecha_gasto AS fecha
    FROM Gasto_viaje g INNER JOIN Tipo_Gasto tg ON g.id_tipo_gasto = tg.id_tipo_gasto;

    select * from consolidado_gastos_taller_viaje;

    -- Vista 4: muestra solo los vehículos con el estado Disponible en el catálogo.

    create view vista_vehiculos_disponibles as select
    v.id_vehiculo,
    v.placa as placa,
    v.marca as marca,
    v.modelo as modelo,
    v.capacidad_m3 as m3,
    tv.nombre_tipo as tipo_vehiculo,
    ev.nombre_estado_vehiculo as estado_vehiculo
    from Vehiculo v
    inner join Tipo_vehiculo tv on v.id_tipo_vehiculo = tv.id_tipo_vehiculo
    inner join Estado_Vehiculo ev on v.id_estado_vehiculo = ev.id_estado_vehiculo
    where ev.nombre_estado_vehiculo = 'disponible';

    select * from vista_vehiculos_disponibles;

-- 6. Procedimientos almacenados
-- CALL ejecuta una rutina que recibe datos. DELIMITER cambia cómo el cliente de MySQL reconoce el final de la rutina.

-- Procedimiento 1: recibe el ID de un cliente y filtra sus solicitudes en la vista de resumen.

    DELIMITER $



	CREATE PROCEDURE sp_consultar_solicitudes_cliente (
		IN p_id_usuario INT
	)
	BEGIN
		SELECT *
		FROM vista_solicitudes_resumen
		WHERE id_usuario = p_id_usuario;
		END $

		DELIMITER ;

call sp_consultar_solicitudes_cliente(1);


    DELIMITER $

-- Procedimiento 2: recibe la placa y trae el historial de mantenimientos de ese vehículo.

create procedure sp_consultar_mantenimientos_vehiculo(
    in p_placa varchar (20)
    )
    begin
		select
        veh.placa as placa,
        veh.marca as marca,
        veh.modelo as modelo,
		tipman.nombre_tipo_mantenimiento as tipo_mantenimiento,
        mant.costo as costo_mantenimiento,
        mant.fecha_mantenimiento as fecha_mantenimiento
        from Vehiculo veh
        inner join Mantenimiento mant on veh.id_vehiculo = mant.id_vehiculo
        inner join Tipo_Mantenimiento tipman on mant.id_tipo_mantenimiento = tipman.id_tipo_mantenimiento
        where veh.placa = p_placa;

	end $

    DELIMITER ;

call sp_consultar_mantenimientos_vehiculo('LJU787');  -- siempre comillas simples para busacr la placa en esta parte

-- Procedimiento 3: cambia el estado del vehículo que se indica por ID.

delimiter $

create procedure sp_actualizar_estado_vehiculo (
    in p_id_vehiculo int,
    in p_id_estado_vehiculo int
)
begin
    update Vehiculo
    set id_estado_vehiculo = p_id_estado_vehiculo
    where id_vehiculo = p_id_vehiculo;
end $

delimiter ;

-- Ejemplo: cambia el estado dentro de una transacción y ROLLBACK lo deja como estaba.
START TRANSACTION;
CALL sp_actualizar_estado_vehiculo(1, 2);
ROLLBACK;

-- Procedimiento 4: recibe los datos y registra una fila nueva en Mantenimiento.

delimiter $

create procedure sp_registrar_mantenimiento_vehiculo (
    in p_id_vehiculo int,
    in p_id_tipo_mantenimiento int,
    in p_costo decimal(10,2),
    in p_fecha_mantenimiento date,
    in p_observaciones varchar(255)
)
begin
    insert into Mantenimiento (id_vehiculo, id_tipo_mantenimiento, costo, fecha_mantenimiento, observaciones)
    values (p_id_vehiculo, p_id_tipo_mantenimiento, p_costo, p_fecha_mantenimiento, p_observaciones);
end $

delimiter ;

-- Ejemplo: registra un mantenimiento de prueba y lo deshace al final.
start transaction;
call sp_registrar_mantenimiento_vehiculo(1, 2, 150000.00, '2026-10-24', 'Revisión del sistema de frenos');
rollback;



-- 7. Función de IVA
-- Recibe un costo y devuelve solo el IVA del ejemplo, no el total con impuesto.

delimiter $

create function fn_calcular_iva(p_costo decimal(10,2))
returns decimal (10,2)
deterministic
no sql
begin
 declare v_iva decimal(10,2);

 set v_iva =  p_costo * 0.19; -- calculamos el 19% multiplicando el costo por 0.19

 return v_iva;
 end $

delimiter ;

select fn_calcular_iva(10000.00) as  valor_iva; -- aqui probamos si funciona correctamente

-- Validación de costos y prueba de transacción
-- CHECK exige un costo mayor que cero al insertar o actualizar.
-- Ejemplo de rechazo (ejecuta esta línea por separado):
-- CALL sp_registrar_mantenimiento_vehiculo(1, 2, -50000.00, '2026-10-25', 'Prueba');

-- Aquí se cambia el estado y se registra un mantenimiento juntos; ROLLBACK deshace ambos cambios.
START TRANSACTION;
UPDATE Vehiculo SET id_estado_vehiculo = 2 WHERE id_vehiculo = 1;
INSERT INTO Mantenimiento (id_vehiculo, id_tipo_mantenimiento, costo, fecha_mantenimiento, observaciones)
VALUES (1, 1, 50000.00, '2026-10-25', 'Inspección visual de práctica');
SELECT id_vehiculo, id_estado_vehiculo FROM Vehiculo WHERE id_vehiculo = 1;
ROLLBACK; -- Conserva intactos el vehículo y los datos de ejemplo.

-- Alcance y seguridad
-- El prototipo React todavía no se conecta a esta base. password_hash conserva
-- el campo del modelo; un futuro backend guardará un hash de contraseña seguro,
-- nunca la contraseña en texto ni un SHA-256 directo.
-- Los permisos de operación se asignan fuera de este script por el administrador
-- de MySQL: taller solo consulta vehículos y registra o actualiza mantenimientos.
-- No se crean cuentas automáticamente ni se incluyen contraseñas en el archivo.
