import { useState } from 'react';
import './admin_comun.css';
import './servicios.css';

const formatearCOP = (valor) => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  }).format(valor);
};

export default function Servicios({
  setPage,
  serviciosCliente = [],
  etapaActual = 0,
  cambiarEtapa,
  mostrarToast
}) {
  const [filtroEstado, setFiltroEstado] = useState('Todos');
  const [busqueda, setBusqueda] = useState('');

  // Catálogo real: todos los servicios guardados en lc_servicios (de todos los clientes)
  const catalogoServicios = serviciosCliente;

  const serviciosFiltrados = catalogoServicios.filter((srv) => {
    const coincideEstado =
      filtroEstado === 'Todos' || srv.estado === filtroEstado;
    const texto = busqueda.trim().toLowerCase();
    const coincideTexto =
      !texto ||
      srv.codigo.toLowerCase().includes(texto) ||
      (srv.clienteNombre || '').toLowerCase().includes(texto) ||
      srv.origen.toLowerCase().includes(texto) ||
      srv.destino.toLowerCase().includes(texto);

    return coincideEstado && coincideTexto;
  });

  // Avanza la etapa del servicio en marcha; al llegar a la última se completa
  const avanzarEtapaAdmin = (srv) => {
    if (!cambiarEtapa || etapaActual >= 3) return;
    const siguiente = etapaActual + 1;
    cambiarEtapa(siguiente, srv);
    mostrarToast(`Etapa de ${srv.codigo} actualizada a fase ${siguiente + 1} de 4`);
  };

  const obtenerBadge = (estado) => {
    if (estado === 'Asignado') return 'badge-terra';
    if (estado === 'Pendiente') return 'badge-ocre';
    return 'badge-verde';
  };

  const obtenerClaseBorde = (estado) => {
    if (estado === 'Asignado') return 'en-curso';
    if (estado === 'Completado') return 'completado';
    return '';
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
            <p className="adm-codigo-vista">
              Control operativo · {catalogoServicios.length} órdenes registradas
            </p>
            <h1 className="adm-titulo-vista">Gestión general de servicios</h1>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPage('ad_asignaciones')}
          className="btn btn-primario"
        >
          <span className="material-symbols-outlined">assignment_ind</span>
          Ir a despacho y asignaciones
        </button>
      </div>

      <div className="asrv-controles">
        <div className="asrv-buscador">
          <input
            className="inp"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar por código, cliente o dirección..."
          />
        </div>

        <div className="asrv-filtros">
          {['Todos', 'Pendiente', 'Asignado', 'Completado'].map((estado) => (
            <button
              key={estado}
              type="button"
              onClick={() => setFiltroEstado(estado)}
              className={`asrv-filtro-btn ${filtroEstado === estado ? 'activo' : ''}`}
            >
              {estado}
            </button>
          ))}
        </div>
      </div>

      {serviciosFiltrados.length === 0 ? (
        <div className="asrv-vacio">
          No se encontraron órdenes que coincidan con los filtros aplicados.
        </div>
      ) : (
        <div className="asrv-lista">
          {serviciosFiltrados.map((srv) => (
            <article
              key={srv.codigo}
              className={`card asrv-card ${obtenerClaseBorde(srv.estado)}`}
            >
              <div className="asrv-top">
                <div>
                  <p className="asrv-codigo">
                    {srv.codigo} · Cliente: <strong>{srv.clienteNombre}</strong>
                  </p>
                  <h2 className="asrv-titulo">{srv.titulo}</h2>
                  <p className="asrv-subfecha">Fecha programada: {srv.fecha}</p>
                </div>

                <span className={`badge ${obtenerBadge(srv.estado)}`}>
                  {srv.estado}
                </span>
              </div>

              <div className="asrv-datos-grid">
                <div>
                  <p className="asrv-dato-label">Vehículo</p>
                  <p className="asrv-dato-valor">{srv.vehiculo}</p>
                </div>
                <div>
                  <p className="asrv-dato-label">Conductor / Placa</p>
                  <p className="asrv-dato-valor">
                    {srv.conductorNombre}
                    {srv.vehiculoPlaca ? ` (${srv.vehiculoPlaca})` : ''}
                  </p>
                </div>
                <div>
                  <p className="asrv-dato-label">Trayecto</p>
                  <p className="asrv-dato-valor">
                    {srv.origen} → {srv.destino}
                  </p>
                </div>
                <div>
                  <p className="asrv-dato-label">Valor del servicio</p>
                  <p className="asrv-dato-precio">{formatearCOP(srv.valor)}</p>
                </div>
              </div>

              <div className="asrv-footer">
                <span className="asrv-ruta-resumen">
                  {srv.estado === 'Pendiente'
                    ? 'Requiere asignación de unidad y conductor antes del despacho'
                    : srv.estado === 'Asignado'
                    ? 'Operación monitoreada en tiempo real'
                    : 'Servicio cerrado y acta digital archivada'}
                </span>

                <div className="asrv-acciones">
                  {srv.estado === 'Pendiente' && (
                    <button
                      type="button"
                      onClick={() => setPage('ad_asignaciones')}
                      className="btn btn-primario"
                    >
                      <span className="material-symbols-outlined">assignment_ind</span>
                      Asignar flota
                    </button>
                  )}

                  {srv.estado === 'Asignado' && etapaActual < 3 && (
                    <button
                      type="button"
                      onClick={() => avanzarEtapaAdmin(srv)}
                      className="btn btn-secundario"
                    >
                      <span className="material-symbols-outlined">fast_forward</span>
                      Avanzar etapa operativa
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}