-- Logisty Cargo System | Función y transacción
-- Muestra el IVA y prueba cambios que se deshacen al hacer ROLLBACK.

USE Logisty_Cargo_Sustentacion;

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
