-- Logisty Cargo System | Procedimientos
-- Ejecuta después del 04. Los dos ejemplos que escriben datos usan ROLLBACK.

USE Logisty_Cargo_Sustentacion;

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
