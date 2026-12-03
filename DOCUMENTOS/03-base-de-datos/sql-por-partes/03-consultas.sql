-- Logisty Cargo System | Consultas
-- Ejecuta después del 02. Para exponer, abre primero la consulta de la solicitud #1.

USE Logisty_Cargo_Sustentacion;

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
