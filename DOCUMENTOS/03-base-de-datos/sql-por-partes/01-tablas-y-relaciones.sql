-- Logisty Cargo System | Tablas y relaciones
-- Crea una base nueva de práctica. Si ya existe, no continúes con la carga.
-- MySQL 8.0.16 o posterior. Este archivo no borra datos.
create database Logisty_Cargo_Sustentacion character set utf8mb4 collate utf8mb4_0900_ai_ci;
use Logisty_Cargo_Sustentacion;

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
