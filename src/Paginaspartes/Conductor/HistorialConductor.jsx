import { useState } from 'react';
import './conductor_comun.css';
import './HistorialConductor.css';

export default function HistorialConductor({
  setPage,
  usuarioActual,
  serviciosCliente = []
}) {
  const [filtroTipo, setFiltroTipo] = useState('Todas');

  // Historial real: servicios completados por este conductor (guardados en lc_servicios)
  const listaCompleta = serviciosCliente
    .filter((s) => s.conductorId === usuarioActual?.id && s.estado === 'Completado')
    .map((s) => ({
      codigo: s.codigo,
      fecha: s.fecha,
      ruta: `${s.origen} → ${s.destino}`,
      tipo: s.destino.includes('Chía') || s.origen.includes('Chía') ? 'Intermunicipal' : 'Urbana',
      cliente: s.clienteNombre,
      calificacion: `${Number(usuarioActual?.calificacion || 5).toFixed(1)} ★`
    }));

  const serviciosFiltrados =
    filtroTipo === 'Todas'
      ? listaCompleta
      : listaCompleta.filter((srv) => srv.tipo === filtroTipo);

  return (
    <main className="cond-contenedor">
      {/* Encabezado común */}
      <div className="cond-subvista-header">
        <div className="cond-subvista-izq">
          <button
            type="button"
            onClick={() => setPage('dash_conductor')}
            className="cond-btn-volver"
          >
            <span className="material-symbols-outlined">arrow_back</span>
            Volver a Mi ruta
          </button>
          <div>
            <p className="cond-codigo-servicio">
              Conductor {usuarioActual?.nombre} · Placa {usuarioActual?.placa || 'ABC-123'}
            </p>
            <h1 className="cond-titulo-vista">Historial de servicios realizados</h1>
          </div>
        </div>

        <span className="badge badge-verde">{listaCompleta.length} entregados</span>
      </div>

      {/* Tarjetas métricas superiores */}
      <div className="hc-resumen-grid">
        <div className="hc-kpi-card">
          <p className="hc-kpi-etiqueta">Mudanzas completadas</p>
          <p className="hc-kpi-valor verde">{listaCompleta.length}</p>
        </div>

        <div className="hc-kpi-card">
          <p className="hc-kpi-etiqueta">Calificación promedio</p>
          <p className="hc-kpi-valor ocre">{Number(usuarioActual?.calificacion || 5).toFixed(1)} ★</p>
        </div>

        <div className="hc-kpi-card">
          <p className="hc-kpi-etiqueta">Cumplimiento a tiempo</p>
          <p className="hc-kpi-valor">100%</p>
        </div>
      </div>

      {/* Tabla con filtros */}
      <section className="card hc-tarjeta-tabla">
        <div className="hc-tabla-top">
          <div>
            <h2 className="cond-subtitulo-card" style={{ marginBottom: 0 }}>
              Registro de entregas verificadas
            </h2>
            <p className="hc-subtitulo">
              Filtra tus recorridos por cobertura urbana o intermunicipal
            </p>
          </div>

          <div className="hc-filtros">
            {['Todas', 'Urbana', 'Intermunicipal'].map((categoria) => (
              <button
                key={categoria}
                type="button"
                onClick={() => setFiltroTipo(categoria)}
                className={`hc-filtro-btn ${filtroTipo === categoria ? 'activo' : ''}`}
              >
                {categoria}
              </button>
            ))}
          </div>
        </div>

        <div className="hc-tabla-scroll">
          <table className="hc-tabla">
            <thead>
              <tr>
                <th>Código</th>
                <th>Fecha</th>
                <th>Trayecto</th>
                <th>Cobertura</th>
                <th>Cliente</th>
                <th>Calificación</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {serviciosFiltrados.map((srv) => (
                <tr key={srv.codigo}>
                  <td className="hc-codigo">{srv.codigo}</td>
                  <td>{srv.fecha}</td>
                  <td>{srv.ruta}</td>
                  <td>{srv.tipo}</td>
                  <td>{srv.cliente}</td>
                  <td className="hc-calificacion">{srv.calificacion}</td>
                  <td>
                    <span className="badge badge-verde">Entregado</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}