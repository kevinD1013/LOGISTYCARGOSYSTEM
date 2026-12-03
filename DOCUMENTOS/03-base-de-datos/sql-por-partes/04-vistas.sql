-- Logisty Cargo System | Vistas
-- Crea las vistas una sola vez; los SELECT se pueden consultar de nuevo.

USE Logisty_Cargo_Sustentacion;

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
