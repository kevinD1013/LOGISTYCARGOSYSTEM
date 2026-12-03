import { useState } from 'react';
import './cliente_comun.css';
import './mis_servicios.css';

const formatearCOP = (valor) => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  }).format(valor);
};

export default function MisServicios({
  setPage,
  usuarioActual,
  serviciosCliente = [],
  mostrarToast
}) {
  const [filtroEstado, setFiltroEstado] = useState('Todos');
  const [calificaciones, setCalificaciones] = useState({
    'SRV-2026-00815': 5,
    'SRV-2026-00762': 5
  });

  // Los servicios son los reales guardados en lc_servicios (ya filtrados por cliente en App.jsx)
  const todosLosServicios = serviciosCliente;

  const serviciosFiltrados =
    filtroEstado === 'Todos'
      ? todosLosServicios
      : todosLosServicios.filter((srv) => srv.estado === filtroEstado);

  const calificarServicio = (codigo, estrellas) => {
    setCalificaciones({
      ...calificaciones,
      [codigo]: estrellas
    });
    mostrarToast(`Calificación de ${estrellas} ★ registrada para ${codigo}`);
  };

  const obtenerBadgeEstado = (estado) => {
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
    <main className="cli-contenedor">
      <div className="cli-subvista-header">
        <div className="cli-subvista-izq">
          <button
            type="button"
            onClick={() => setPage('dash_cliente')}
            className="cli-btn-volver"
          >
            <span className="material-symbols-outlined">arrow_back</span>
            Volver a Mi panel
          </button>
          <div>
            <p className="cli-codigo-servicio">
              Cliente {usuarioActual?.nombre || 'Cliente'} · {todosLosServicios.length} órdenes
            </p>
            <h1 className="cli-titulo-vista">Mis servicios y mudanzas</h1>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPage('cl_solicitar')}
          className="btn btn-primario"
        >
          <span className="material-symbols-outlined">add</span>
          Agendar nueva mudanza
        </button>
      </div>

      <div className="ms-barra-controles">
        <div className="ms-filtros">
          {['Todos', 'Pendiente', 'Asignado', 'Completado'].map((estado) => (
            <button
              key={estado}
              type="button"
              onClick={() => setFiltroEstado(estado)}
              className={`ms-filtro-btn ${filtroEstado === estado ? 'activo' : ''}`}
            >
              {estado}
            </button>
          ))}
        </div>

        <span className="badge badge-ocre">
          Mostrando {serviciosFiltrados.length} de {todosLosServicios.length}
        </span>
      </div>

      {serviciosFiltrados.length === 0 ? (
        <div className="ms-vacio">
          No tienes servicios registrados bajo el filtro <strong>{filtroEstado}</strong>.
        </div>
      ) : (
        <div className="ms-lista">
          {serviciosFiltrados.map((srv) => {
            const puntaje = calificaciones[srv.codigo] || 0;

            return (
              <article
                key={srv.codigo}
                className={`card ms-card ${obtenerClaseBorde(srv.estado)}`}
              >
                <div className="ms-card-top">
                  <div>
                    <p className="ms-codigo">{srv.codigo}</p>
                    <h2 className="ms-titulo">{srv.titulo}</h2>
                    <p className="ms-fecha">
                      Fecha: {srv.fecha} · {srv.franja}
                    </p>
                  </div>

                  <span className={`badge ${obtenerBadgeEstado(srv.estado)}`}>
                    {srv.estado}
                  </span>
                </div>

                <div className="ms-trayecto-grid">
                  <div>
                    <p className="ms-punto-label">Origen</p>
                    <p className="ms-punto-texto">{srv.origen}</p>
                  </div>
                  <div>
                    <p className="ms-punto-label">Destino</p>
                    <p className="ms-punto-texto">{srv.destino}</p>
                  </div>
                </div>

                <div className="ms-meta-grid">
                  <div>
                    <p className="ms-meta-etiqueta">Vehículo</p>
                    <p className="ms-meta-valor">{srv.vehiculo}</p>
                  </div>
                  <div>
                    <p className="ms-meta-etiqueta">Conductor / Placa</p>
                    <p className="ms-meta-valor">
                      {srv.conductorNombre}
                    {srv.vehiculoPlaca ? ` (${srv.vehiculoPlaca})` : ''}
                    </p>
                  </div>
                  <div>
                    <p className="ms-meta-etiqueta">Inventario</p>
                    <p className="ms-meta-valor">{srv.articulosCount} artículos</p>
                  </div>
                  <div>
                    <p className="ms-meta-etiqueta">Tarifa acordada</p>
                    <p className="ms-meta-precio">{formatearCOP(srv.valor)}</p>
                  </div>
                </div>

                <div className="ms-card-footer">
                  {srv.estado === 'Asignado' && (
                    <>
                      <span className="cli-caja-info">
                        Unidad asignada y en operación hacia el destino
                      </span>
                      <button
                        type="button"
                        onClick={() => setPage('cl_seguimiento')}
                        className="btn btn-primario"
                      >
                        <span className="material-symbols-outlined">location_on</span>
                        Rastrear en mapa vivo
                      </button>
                    </>
                  )}

                  {srv.estado === 'Pendiente' && (
                    <>
                      <span className="cli-caja-info">
                        Orden recibida · Pendiente de asignación de flota
                      </span>
                      <button
                        type="button"
                        onClick={() => setPage('cl_pagos')}
                        className="btn btn-secundario"
                      >
                        <span className="material-symbols-outlined">payments</span>
                        Ir a pagos
                      </button>
                    </>
                  )}

                  {srv.estado === 'Completado' && (
                    <>
                      <div className="ms-calificacion-bloque">
                        <span>Tu calificación del servicio:</span>
                        <div className="ms-estrellas">
                          {[1, 2, 3, 4, 5].map((num) => (
                            <button
                              key={num}
                              type="button"
                              onClick={() => calificarServicio(srv.codigo, num)}
                              className={`ms-estrella-btn ${
                                num <= puntaje ? 'iluminada' : ''
                              }`}
                              aria-label={`Calificar con ${num} estrellas`}
                            >
                              ★
                            </button>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setPage('cl_cotizacion')}
                        className="btn btn-secundario"
                      >
                        <span className="material-symbols-outlined">refresh</span>
                        Cotizar traslado similar
                      </button>
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}