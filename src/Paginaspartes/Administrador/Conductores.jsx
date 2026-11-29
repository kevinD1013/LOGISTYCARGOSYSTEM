import { useState } from 'react';
import { ADMINISTRADORES } from '../../datos/administradores';
import './admin_comun.css';
import './conductores.css';

// Normaliza texto (sin tildes, espacios ni puntos) para comparar documentos y correos
const normalizarTexto = (texto = '') =>
  texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();

const limpiarDocumento = (documento = '') =>
  normalizarTexto(documento).replace(/[^a-z0-9]/g, '');

export default function Conductores({
  setPage,
  conductoresLista = [],
  setConductoresLista,
  vehiculosFlota = [],
  clientes = [],
  mostrarToast
}) {
  const [filtroEstado, setFiltroEstado] = useState('Todos');

  const [nombre, setNombre] = useState('');
  const [documento, setDocumento] = useState('');
  const [telefono, setTelefono] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [licencia, setLicencia] = useState('C2 · Vigente 2028');
  const [vehiculoAsignado, setVehiculoAsignado] = useState('');

  // La lista real vive en App.jsx y se guarda sola en localStorage (lc_conductores)
  const equipoActivo = conductoresLista;

  const guardarCambiosEquipo = (nuevaLista) => {
    if (setConductoresLista) {
      setConductoresLista(nuevaLista);
    }
  };

  // Disponible <-> Descanso. El estado "En ruta" lo maneja el despacho, no se cambia a mano
  const alternarEstadoConductor = (id) => {
    const conductor = equipoActivo.find((cond) => cond.id === id);
    if (!conductor) return;

    if (conductor.estado === 'En ruta') {
      mostrarToast(`${conductor.nombre} está en ruta con un servicio asignado`);
      return;
    }

    const siguienteEstado = conductor.estado === 'Disponible' ? 'Descanso' : 'Disponible';
    guardarCambiosEquipo(
      equipoActivo.map((cond) => (cond.id === id ? { ...cond, estado: siguienteEstado } : cond))
    );
    mostrarToast(`Estado de ${conductor.nombre} actualizado a ${siguienteEstado}`);
  };

  // Elimina al conductor de la lista (y por tanto de lc_conductores)
  const eliminarConductor = (id, nombreCond) => {
    const conductor = equipoActivo.find((cond) => cond.id === id);
    if (conductor && conductor.estado === 'En ruta') {
      mostrarToast(`No se puede eliminar a ${nombreCond}: tiene un servicio en curso`);
      return;
    }
    guardarCambiosEquipo(equipoActivo.filter((cond) => cond.id !== id));
    mostrarToast(`Conductor ${nombreCond} eliminado de la flota`);
  };

  const registrarConductor = (e) => {
    e.preventDefault();
    const correoLimpio = correo.trim().toLowerCase();
    if (!nombre.trim() || !documento.trim() || !correoLimpio || !password) return;

    // No se repite el documento
    const documentoRepetido = equipoActivo.some(
      (c) => limpiarDocumento(c.documento) === limpiarDocumento(documento)
    );
    if (documentoRepetido) {
      mostrarToast('Ya existe un conductor con ese documento');
      return;
    }

    // No se repite el correo (conductores, clientes ni administradores)
    const correoRepetido = [...equipoActivo, ...clientes, ...ADMINISTRADORES].some(
      (u) => u.correo && u.correo.toLowerCase() === correoLimpio
    );
    if (correoRepetido) {
      mostrarToast('Ese correo ya está registrado en el sistema');
      return;
    }

    // Conductor nuevo: sin viajes, calificación 5.0 y Disponible; puede iniciar sesión ya
    const nuevoConductor = {
      id: `COND-${Date.now()}`,
      nombre: nombre.trim(),
      documento: documento.trim(),
      telefono: telefono.trim() || '315 000 0000',
      correo: correoLimpio,
      password,
      rol: 'conductor',
      licencia,
      vehiculoAsignado,
      viajes: 0,
      calificacion: 5.0,
      estado: 'Disponible'
    };

    guardarCambiosEquipo([nuevoConductor, ...equipoActivo]);
    setNombre('');
    setDocumento('');
    setTelefono('');
    setCorreo('');
    setPassword('');
    mostrarToast(`Conductor ${nuevoConductor.nombre} registrado con acceso activo`);
  };

  const obtenerIniciales = (texto = 'CD') =>
    texto
      .trim()
      .split(' ')
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('');

  const obtenerBadge = (estado) => {
    if (estado === 'Disponible') return 'badge-verde';
    if (estado === 'En ruta') return 'badge-terra';
    return 'badge-ocre';
  };

  const obtenerClaseBorde = (estado) => {
    if (estado === 'En ruta') return 'en-ruta';
    if (estado === 'Descanso') return 'descanso';
    return '';
  };

  const conductoresFiltrados =
    filtroEstado === 'Todos'
      ? equipoActivo
      : equipoActivo.filter((c) => c.estado === filtroEstado);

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
              Talento operativo · {equipoActivo.length} conductores activos
            </p>
            <h1 className="adm-titulo-vista">Gestión de conductores</h1>
          </div>
        </div>

        <span className="badge badge-verde">
          {equipoActivo.filter((c) => c.estado === 'Disponible').length} disponible(s) hoy
        </span>
      </div>

      <div className="acond-grid">
        <section>
          <div className="acond-filtros">
            {['Todos', 'Disponible', 'En ruta', 'Descanso'].map((estado) => (
              <button
                key={estado}
                type="button"
                onClick={() => setFiltroEstado(estado)}
                className={`acond-filtro-btn ${filtroEstado === estado ? 'activo' : ''}`}
              >
                {estado}
              </button>
            ))}
          </div>

          <div className="acond-lista">
            {conductoresFiltrados.map((cond) => (
              <article
                key={cond.id}
                className={`card acond-card ${obtenerClaseBorde(cond.estado)}`}
              >
                <div className="acond-card-top">
                  <div className="acond-perfil">
                    <div className="acond-avatar">
                      {obtenerIniciales(cond.nombre)}
                    </div>
                    <div>
                      <h2 className="acond-nombre">{cond.nombre}</h2>
                      <p className="acond-subdato">
                        {cond.id} · {cond.documento}
                        {cond.correo ? ` · ${cond.correo}` : ''}
                      </p>
                    </div>
                  </div>

                  <span className={`badge ${obtenerBadge(cond.estado)}`}>
                    {cond.estado}
                  </span>
                </div>

                <div className="acond-meta-grid">
                  <div>
                    <p className="acond-meta-label">Licencia</p>
                    <p className="acond-meta-valor">{cond.licencia}</p>
                  </div>
                  <div>
                    <p className="acond-meta-label">Unidad asignada</p>
                    <p className="acond-meta-valor">{cond.vehiculoAsignado || 'Sin asignar'}</p>
                  </div>
                  <div>
                    <p className="acond-meta-label">Viajes realizados</p>
                    <p className="acond-meta-valor">{cond.viajes || 0} servicios</p>
                  </div>
                  <div>
                    <p className="acond-meta-label">Calificación</p>
                    <p className="acond-meta-valor">{Number(cond.calificacion || 5).toFixed(1)} ★</p>
                  </div>
                </div>

                <div className="acond-footer">
                  <span className="acond-contacto">
                    <span className="material-symbols-outlined">call</span>
                    +57 {cond.telefono}
                  </span>

                  <div className="acond-acciones-footer">
                    <button
                      type="button"
                      onClick={() => alternarEstadoConductor(cond.id)}
                      className="btn btn-secundario"
                    >
                      <span className="material-symbols-outlined">sync</span>
                      Cambiar disponibilidad
                    </button>

                    <button
                      type="button"
                      onClick={() => eliminarConductor(cond.id, cond.nombre)}
                      className="acond-btn-eliminar"
                    >
                      <span className="material-symbols-outlined">delete</span>
                      Eliminar
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="card acond-tarjeta-form">
          <h2 className="adm-subtitulo-card">Vincular nuevo conductor</h2>

          <form onSubmit={registrarConductor}>
            <div className="adm-campo">
              <label className="lbl">Nombre completo</label>
              <input
                className="inp"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej. Luis Fernando Rodríguez"
                required
              />
            </div>

            <div className="acond-fila-doble adm-campo">
              <div>
                <label className="lbl">Número de documento</label>
                <input
                  className="inp"
                  value={documento}
                  onChange={(e) => setDocumento(e.target.value)}
                  placeholder="Ej. CC 1.024.889.110"
                  required
                />
              </div>

              <div>
                <label className="lbl">Teléfono móvil</label>
                <input
                  className="inp"
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                  placeholder="Ej. 312 456 7890"
                  required
                />
              </div>
            </div>

            <div className="acond-fila-doble adm-campo">
              <div>
                <label className="lbl">Correo de acceso</label>
                <input
                  type="email"
                  className="inp"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  placeholder="conductor@logisty.com"
                  required
                />
              </div>

              <div>
                <label className="lbl">Contraseña inicial</label>
                <input
                  type="password"
                  className="inp"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 4 caracteres"
                  minLength={4}
                  required
                />
              </div>
            </div>

            <div className="acond-fila-doble adm-campo">
              <div>
                <label className="lbl">Categoría licencia</label>
                <select
                  className="inp"
                  value={licencia}
                  onChange={(e) => setLicencia(e.target.value)}
                >
                  <option>C2 · Vigente 2028</option>
                  <option>C3 · Vigente 2029</option>
                  <option>C1 · Vigente 2027</option>
                </select>
              </div>

              <div>
                <label className="lbl">Vehículo habitual</label>
                <select
                  className="inp"
                  value={vehiculoAsignado}
                  onChange={(e) => setVehiculoAsignado(e.target.value)}
                >
                  <option value="">Sin asignar</option>
                  {vehiculosFlota.map((veh) => (
                    <option key={veh.placa} value={`${veh.placa} (${veh.modelo})`}>
                      {veh.placa} · {veh.modelo}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn-primario adm-btn-full">
              <span className="material-symbols-outlined">person_add</span>
              Registrar conductor en flota
            </button>
          </form>
        </aside>
      </div>
    </main>
  );
}