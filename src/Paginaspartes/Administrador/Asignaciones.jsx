import { useState } from 'react';
import './admin_comun.css';
import './asignaciones.css';

export default function Asignaciones({
  setPage,
  serviciosCliente = [],
  asignarServicio,
  vehiculosFlota = [],
  conductoresLista = [],
  mostrarToast
}) {
  // Solo se despachan servicios Pendientes con conductores y vehículos Disponibles
  const pendientes = serviciosCliente.filter((s) => s.estado === 'Pendiente');
  const conductoresDisponibles = conductoresLista.filter((c) => c.estado === 'Disponible');
  const vehiculosDisponibles = vehiculosFlota.filter((v) => v.estado === 'Disponible');

  // Despachos visibles en el panel derecho: pendientes y ya asignados
  const despachosActivos = serviciosCliente.filter(
    (s) => s.estado === 'Pendiente' || s.estado === 'Asignado'
  );

  const [codigoOrden, setCodigoOrden] = useState('');
  const [conductorElegido, setConductorElegido] = useState('');
  const [placaElegida, setPlacaElegida] = useState('');
  const [observacionDespacho, setObservacionDespacho] = useState('');

  // Si lo elegido ya no está disponible, se usa el primero de la lista
  const ordenSeleccionada =
    pendientes.find((o) => o.codigo === codigoOrden) || pendientes[0] || null;
  const conductorObjeto =
    conductoresDisponibles.find((c) => c.id === conductorElegido) ||
    conductoresDisponibles[0] ||
    null;
  const vehiculoObjeto =
    vehiculosDisponibles.find((v) => v.placa === placaElegida) ||
    vehiculosDisponibles[0] ||
    null;

  const puedeAsignar = ordenSeleccionada && conductorObjeto && vehiculoObjeto;

  // Asigna el servicio: App.jsx actualiza servicio, conductor y vehículo a la vez
  const confirmarAsignacion = (e) => {
    e.preventDefault();
    if (!puedeAsignar) {
      mostrarToast('Se necesita un servicio pendiente, un conductor y un vehículo disponibles');
      return;
    }

    const exito = asignarServicio(
      ordenSeleccionada.codigo,
      conductorObjeto.id,
      vehiculoObjeto.placa,
      observacionDespacho.trim()
    );

    if (exito) {
      mostrarToast(
        `Orden ${ordenSeleccionada.codigo} asignada a ${conductorObjeto.nombre} (${vehiculoObjeto.placa})`
      );
      setObservacionDespacho('');
      setCodigoOrden('');
      setConductorElegido('');
      setPlacaElegida('');
    }
  };

  return (
    <main className="adm-contenedor">
      <div className="adm-subvista-header">
        <div className="adm-subvista-izq">
          <button
            type="button"
            onClick={() => setPage('dash_admin')}
            className="adm-btn-volver"
          >
            <span className="material-symbols-outlined">arrow_back</span>
            Volver al Panel
          </button>
          <div>
            <p className="adm-codigo-vista">Centro de despacho · Flota y personal</p>
            <h1 className="adm-titulo-vista">Asignación de conductores y vehículos</h1>
          </div>
        </div>

        <span className="badge badge-ocre">
          {pendientes.length} pendiente(s) de flota
        </span>
      </div>

      <div className="asig-grid">
        <section className="card asig-tarjeta-despacho">
          <h2 className="adm-subtitulo-card">1. Selecciona la orden a despachar</h2>

          <div className="asig-pendientes-lista">
            {pendientes.length === 0 && (
              <p className="asig-orden-ruta">No hay servicios pendientes por asignar.</p>
            )}

            {pendientes.map((orden) => {
              const activa = ordenSeleccionada?.codigo === orden.codigo;

              return (
                <button
                  key={orden.codigo}
                  type="button"
                  onClick={() => setCodigoOrden(orden.codigo)}
                  className={`asig-orden-btn ${activa ? 'seleccionada' : ''}`}
                >
                  <div>
                    <p className="asig-orden-codigo">
                      {orden.codigo} · Fecha: {orden.fecha}
                    </p>
                    <p className="asig-orden-titulo">{orden.titulo}</p>
                    <p className="asig-orden-ruta">
                      {orden.origen} → {orden.destino}
                    </p>
                  </div>

                  <span className="badge badge-ocre">Sin asignar</span>
                </button>
              );
            })}
          </div>

          <form onSubmit={confirmarAsignacion}>
            <h2 className="adm-subtitulo-card">2. Asigna recursos operativos</h2>

            <div className="asig-fila-doble cli-campo">
              <div>
                <label className="lbl">Conductor responsable</label>
                <select
                  className="inp"
                  value={conductorObjeto ? conductorObjeto.id : ''}
                  onChange={(e) => setConductorElegido(e.target.value)}
                >
                  {conductoresDisponibles.length === 0 && (
                    <option value="">Sin conductores disponibles</option>
                  )}
                  {conductoresDisponibles.map((cond) => (
                    <option key={cond.id} value={cond.id}>
                      {cond.nombre} ({cond.licencia || 'Licencia C2'})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="lbl">Vehículo de flota</label>
                <select
                  className="inp"
                  value={vehiculoObjeto ? vehiculoObjeto.placa : ''}
                  onChange={(e) => setPlacaElegida(e.target.value)}
                >
                  {vehiculosDisponibles.length === 0 && (
                    <option value="">Sin vehículos disponibles</option>
                  )}
                  {vehiculosDisponibles.map((veh) => (
                    <option key={veh.placa} value={veh.placa}>
                      {veh.placa} · {veh.modelo}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="adm-campo">
              <label className="lbl">Instrucciones de despacho para el conductor</label>
              <input
                className="inp"
                value={observacionDespacho}
                onChange={(e) => setObservacionDespacho(e.target.value)}
                placeholder="Ej. Presentarse 15 min antes en portería con 2 auxiliares..."
              />
            </div>

            <div className="asig-resumen-previo">
              <strong>Resumen del despacho: </strong>
              La orden <strong>{ordenSeleccionada ? ordenSeleccionada.codigo : '—'}</strong> quedará operada por{' '}
              <strong>{conductorObjeto ? conductorObjeto.nombre : '—'}</strong> en el vehículo{' '}
              <strong>
                {vehiculoObjeto ? `${vehiculoObjeto.modelo} (${vehiculoObjeto.placa})` : '—'}
              </strong>
              .
            </div>

            <button
              type="submit"
              disabled={!puedeAsignar}
              className="btn btn-primario adm-btn-full"
            >
              <span className="material-symbols-outlined">check_circle</span>
              Confirmar asignación y notificar
            </button>
          </form>
        </section>

        <aside className="card asig-tarjeta-activas">
          <h2 className="adm-subtitulo-card">Estado actual de despachos</h2>

          <div className="asig-activas-lista">
            {despachosActivos.length === 0 && (
              <p className="asig-orden-ruta">No hay despachos activos.</p>
            )}

            {despachosActivos.map((orden) => {
              const pendiente = orden.estado === 'Pendiente';

              return (
                <article
                  key={orden.codigo}
                  className={`asig-activa-card ${pendiente ? 'pendiente' : ''}`}
                >
                  <div className="asig-activa-top">
                    <span className="asig-orden-codigo">{orden.codigo}</span>
                    <span className={`badge ${pendiente ? 'badge-ocre' : 'badge-terra'}`}>
                      {orden.estado}
                    </span>
                  </div>
                  <p className="asig-activa-titulo">{orden.titulo}</p>
                  <div className="asig-activa-meta">
                    <span>
                      <strong>Conductor:</strong> {orden.conductorNombre}
                    </span>
                    <span>
                      <strong>Vehículo:</strong> {orden.vehiculo}
                      {orden.vehiculoPlaca ? ` (${orden.vehiculoPlaca})` : ''}
                    </span>
                    <span>
                      <strong>Ruta:</strong> {orden.origen} → {orden.destino}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </aside>
      </div>
    </main>
  );
}
