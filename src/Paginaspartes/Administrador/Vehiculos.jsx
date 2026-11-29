import { useState } from 'react';
import './admin_comun.css';
import './vehiculos.css';

export default function Vehiculos({
  setPage,
  vehiculosFlota = [],
  setVehiculosFlota,
  conductoresLista = [],
  fallasMecanicas = [],
  mostrarToast
}) {
  const [filtroEstado, setFiltroEstado] = useState('Todos');

  // Si placaEditando tiene valor, el formulario está editando ese vehículo
  const [placaEditando, setPlacaEditando] = useState('');
  const [placa, setPlaca] = useState('');
  const [modelo, setModelo] = useState('Chevrolet NPR (3.5 Ton)');
  const [anio, setAnio] = useState('2025');
  const [capacidad, setCapacidad] = useState('3.5 Ton · 22 m³');
  const [conductorFijo, setConductorFijo] = useState('Sin asignar');

  // La flota real vive en App.jsx y se guarda sola en localStorage (lc_vehiculos)
  const flotaActiva = vehiculosFlota;

  const guardarCambiosFlota = (nuevaFlota) => {
    if (setVehiculosFlota) {
      setVehiculosFlota(nuevaFlota);
    }
  };

  // Disponible <-> Mantenimiento. El estado "En ruta" lo maneja el despacho
  const cambiarEstadoVehiculo = (placaObjetivo) => {
    const vehiculo = flotaActiva.find((veh) => veh.placa === placaObjetivo);
    if (!vehiculo) return;

    if (vehiculo.estado === 'En ruta') {
      mostrarToast(`La unidad ${vehiculo.placa} está en ruta con un servicio asignado`);
      return;
    }

    const siguiente = vehiculo.estado === 'Disponible' ? 'Mantenimiento' : 'Disponible';
    guardarCambiosFlota(
      flotaActiva.map((veh) => (veh.placa === placaObjetivo ? { ...veh, estado: siguiente } : veh))
    );
    mostrarToast(`Unidad ${vehiculo.placa} cambiada a estado: ${siguiente}`);
  };

  // Limpia el formulario y sale del modo edición
  const reiniciarFormulario = () => {
    setPlacaEditando('');
    setPlaca('');
    setModelo('Chevrolet NPR (3.5 Ton)');
    setAnio('2025');
    setCapacidad('3.5 Ton · 22 m³');
    setConductorFijo('Sin asignar');
  };

  // Carga los datos del vehículo en el formulario para editarlo
  const editarVehiculo = (veh) => {
    setPlacaEditando(veh.placa);
    setPlaca(veh.placa);
    setModelo(veh.modelo);
    setAnio(veh.anio);
    setCapacidad(veh.capacidad);
    setConductorFijo(veh.conductorFijo);
  };

  const eliminarVehiculo = (veh) => {
    if (veh.estado === 'En ruta') {
      mostrarToast(`No se puede eliminar ${veh.placa}: tiene un servicio en curso`);
      return;
    }
    guardarCambiosFlota(flotaActiva.filter((item) => item.placa !== veh.placa));
    if (placaEditando === veh.placa) reiniciarFormulario();
    mostrarToast(`Vehículo ${veh.placa} eliminado de la flota`);
  };

  // Crea un vehículo nuevo o guarda la edición del que se está modificando
  const registrarVehiculo = (e) => {
    e.preventDefault();
    const placaLimpia = placa.trim().toUpperCase();
    if (!placaLimpia) return;

    if (placaEditando) {
      guardarCambiosFlota(
        flotaActiva.map((veh) =>
          veh.placa === placaEditando
            ? { ...veh, modelo, anio: anio.trim() || veh.anio, capacidad, conductorFijo }
            : veh
        )
      );
      mostrarToast(`Vehículo ${placaEditando} actualizado`);
      reiniciarFormulario();
      return;
    }

    // No se repite la placa
    const existe = flotaActiva.some((v) => v.placa === placaLimpia);
    if (existe) {
      mostrarToast(`La placa ${placaLimpia} ya se encuentra registrada`);
      return;
    }

    const nuevaUnidad = {
      placa: placaLimpia,
      modelo,
      anio: anio.trim() || '2025',
      capacidad,
      soat: 'Vigente · Nov 2027',
      tecno: 'Vigente · Nov 2027',
      conductorFijo,
      kilometraje: '1.200 km',
      estado: 'Disponible'
    };

    guardarCambiosFlota([nuevaUnidad, ...flotaActiva]);
    setPlaca('');
    mostrarToast(`Vehículo ${placaLimpia} incorporado a la flota activa`);
  };

  const obtenerBadge = (estado) => {
    if (estado === 'Disponible') return 'badge-verde';
    if (estado === 'En ruta') return 'badge-terra';
    return 'badge-rojo';
  };

  const obtenerClaseBorde = (estado) => {
    if (estado === 'En ruta') return 'en-ruta';
    if (estado === 'Mantenimiento') return 'en-taller';
    return '';
  };

  const flotaFiltrada =
    filtroEstado === 'Todos'
      ? flotaActiva
      : flotaActiva.filter((v) => v.estado === filtroEstado);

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
              Parque automotor · {flotaActiva.length} unidades registradas
            </p>
            <h1 className="adm-titulo-vista">Flota y mantenimiento vehicular</h1>
          </div>
        </div>

        <span className="badge badge-verde">
          {flotaActiva.filter((v) => v.estado === 'Disponible').length} unidad(es) disponible(s)
        </span>
      </div>

      <div className="aveh-grid">
        <section>
          <div className="aveh-filtros">
            {['Todos', 'Disponible', 'En ruta', 'Mantenimiento'].map((estado) => (
              <button
                key={estado}
                type="button"
                onClick={() => setFiltroEstado(estado)}
                className={`aveh-filtro-btn ${filtroEstado === estado ? 'activo' : ''}`}
              >
                {estado}
              </button>
            ))}
          </div>

          <div className="aveh-lista">
            {flotaFiltrada.map((veh) => {
              const fallaReportada = fallasMecanicas.find((f) => f.placa === veh.placa);

              return (
                <article
                  key={veh.placa}
                  className={`card aveh-card ${obtenerClaseBorde(veh.estado)}`}
                >
                  <div className="aveh-card-top">
                    <div className="aveh-identidad">
                      <span className="aveh-placa-badge">{veh.placa}</span>
                      <div>
                        <h2 className="aveh-modelo">{veh.modelo}</h2>
                        <p className="aveh-subdato">
                          Modelo {veh.anio} · {veh.capacidad}
                        </p>
                      </div>
                    </div>

                    <span className={`badge ${obtenerBadge(veh.estado)}`}>
                      {veh.estado}
                    </span>
                  </div>

                  {fallaReportada && (
                    <div className="aveh-alerta-falla">
                      <span className="material-symbols-outlined">build_circle</span>
                      <div>
                        <strong>
                          Reporte mecánico activo ({fallaReportada.severidadTexto}):{' '}
                        </strong>
                        <span>
                          {fallaReportada.sistema} — {fallaReportada.descripcion}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="aveh-meta-grid">
                    <div>
                      <p className="aveh-meta-label">Conductor habitual</p>
                      <p className="aveh-meta-valor">{veh.conductorFijo}</p>
                    </div>
                    <div>
                      <p className="aveh-meta-label">SOAT</p>
                      <p className="aveh-meta-valor">{veh.soat}</p>
                    </div>
                    <div>
                      <p className="aveh-meta-label">Tecnomecánica</p>
                      <p className="aveh-meta-valor">{veh.tecno}</p>
                    </div>
                    <div>
                      <p className="aveh-meta-label">Capacidad útil</p>
                      <p className="aveh-meta-valor">{veh.capacidad}</p>
                    </div>
                  </div>

                  <div className="aveh-footer">
                    <span className="aveh-kilometraje">
                      Odómetro: {veh.kilometraje}
                    </span>

                    <div className="aveh-acciones-footer">
                      <button
                        type="button"
                        onClick={() => cambiarEstadoVehiculo(veh.placa)}
                        className="btn btn-secundario"
                      >
                        <span className="material-symbols-outlined">build</span>
                        Cambiar estado operativo
                      </button>

                      <button
                        type="button"
                        onClick={() => editarVehiculo(veh)}
                        className="btn btn-secundario"
                      >
                        <span className="material-symbols-outlined">edit</span>
                        Editar
                      </button>

                      <button
                        type="button"
                        onClick={() => eliminarVehiculo(veh)}
                        className="aveh-btn-eliminar"
                      >
                        <span className="material-symbols-outlined">delete</span>
                        Eliminar
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <aside className="card aveh-tarjeta-form">
          <h2 className="adm-subtitulo-card">
            {placaEditando ? `Editar vehículo ${placaEditando}` : 'Incorporar nuevo vehículo'}
          </h2>

          <form onSubmit={registrarVehiculo}>
            <div className="aveh-fila-doble adm-campo">
              <div>
                <label className="lbl">Placa del vehículo</label>
                <input
                  className="inp"
                  value={placa}
                  onChange={(e) => setPlaca(e.target.value)}
                  placeholder="Ej. LMN-842"
                  maxLength={7}
                  disabled={Boolean(placaEditando)}
                  required
                />
              </div>

              <div>
                <label className="lbl">Año / Modelo</label>
                <input
                  className="inp"
                  value={anio}
                  onChange={(e) => setAnio(e.target.value)}
                  placeholder="Ej. 2025"
                  required
                />
              </div>
            </div>

            <div className="adm-campo">
              <label className="lbl">Referencia y carrocería</label>
              <select
                className="inp"
                value={modelo}
                onChange={(e) => setModelo(e.target.value)}
              >
                <option>Furgón NHR (2.5 Ton)</option>
                <option>Chevrolet NKR (3.0 Ton)</option>
                <option>Chevrolet NPR (3.5 Ton)</option>
                <option>Camión FVR (6.0 Ton)</option>
              </select>
            </div>

            <div className="aveh-fila-doble adm-campo">
              <div>
                <label className="lbl">Capacidad de carga</label>
                <select
                  className="inp"
                  value={capacidad}
                  onChange={(e) => setCapacidad(e.target.value)}
                >
                  <option>2.5 Ton · 16 m³</option>
                  <option>3.0 Ton · 19 m³</option>
                  <option>3.5 Ton · 22 m³</option>
                  <option>6.0 Ton · 36 m³</option>
                </select>
              </div>

              <div>
                <label className="lbl">Conductor titular</label>
                <select
                  className="inp"
                  value={conductorFijo}
                  onChange={(e) => setConductorFijo(e.target.value)}
                >
                  <option>Sin asignar</option>
                  {conductoresLista.map((cond) => (
                    <option key={cond.id}>{cond.nombre}</option>
                  ))}
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn-primario adm-btn-full">
              <span className="material-symbols-outlined">add_road</span>
              {placaEditando ? 'Guardar cambios' : 'Registrar unidad en flota'}
            </button>

            {placaEditando && (
              <button
                type="button"
                onClick={reiniciarFormulario}
                className="btn btn-secundario adm-btn-full"
              >
                Cancelar edición
              </button>
            )}
          </form>
        </aside>
      </div>
    </main>
  );
}