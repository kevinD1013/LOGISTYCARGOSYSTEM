-- Logisty Cargo System | Datos de prueba
-- Ejecuta después del 01. Los datos se insertan una sola vez.

USE Logisty_Cargo_Sustentacion;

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
