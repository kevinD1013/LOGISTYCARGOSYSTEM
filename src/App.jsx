import { useState, useEffect } from 'react';

// Datos semilla: se usan solo la primera vez, luego manda lo guardado en localStorage
import { ADMINISTRADORES } from './datos/administradores';
import { CONDUCTORES } from './datos/conductores';
import {
  VEHICULOS_INICIALES,
  CLIENTES_INICIALES,
  SERVICIOS_INICIALES,
  FACTURAS_INICIALES,
  TICKETS_INICIALES,
  INVENTARIO_INICIAL
} from './datos/datosIniciales';

// Módulo Autenticación
import Iniciosesion from './Paginaspartes/Iniciosecion/Iniciosesion';
import Registrocliente from './Paginaspartes/Iniciosecion/Registrocliente';
import Recuperacioncontrasena from './Paginaspartes/Iniciosecion/Recuperacioncontrasena';

// Módulo Conductor (Cabecera y 8 vistas)
import HeaderConductor from './componentes/HeaderConductor';
import PanelConductor from './Paginaspartes/Conductor/PanelConductor';
import ParadaActual from './Paginaspartes/Conductor/ParadaActual';
import ChecklistCarga from './Paginaspartes/Conductor/ChecklistCarga';
import GpsNavegacion from './Paginaspartes/Conductor/GpsNavegacion';
import MiVehiculo from './Paginaspartes/Conductor/MiVehiculo';
import ReportarNovedad from './Paginaspartes/Conductor/ReportarNovedad';
import ReportarProblemaMecanico from './Paginaspartes/Conductor/ReportarProblemaMecanico';
import HistorialConductor from './Paginaspartes/Conductor/HistorialConductor';

// Módulo Cliente (Cabecera y 7 vistas)
import HeaderCliente from './componentes/HeaderCliente';
import PanelCliente from './Paginaspartes/Cliente/PanelCliente';
import Cotizacion from './Paginaspartes/Cliente/Cotizacion';
import SolicitarServicio from './Paginaspartes/Cliente/SolicitarServicio';
import SeguimientoServicio from './Paginaspartes/Cliente/SeguimientoServicio';
import MisServicios from './Paginaspartes/Cliente/MisServicios';
import Pagos from './Paginaspartes/Cliente/Pagos';
import Soporte from './Paginaspartes/Cliente/Soporte';

// Módulo Administrador (Cabecera y 8 vistas)
import HeaderAdministrador from './componentes/HeaderAdministrador';
import PanelAdministrador from './Paginaspartes/Administrador/PanelAdministrador';
import Servicios from './Paginaspartes/Administrador/Servicios';
import Asignaciones from './Paginaspartes/Administrador/Asignaciones';
import Conductores from './Paginaspartes/Administrador/Conductores';
import Vehiculos from './Paginaspartes/Administrador/Vehiculos';
import Clientes from './Paginaspartes/Administrador/Clientes';
import Reportes from './Paginaspartes/Administrador/Reportes';
import Configuracion from './Paginaspartes/Administrador/Configuracion';

// Versión de los datos guardados: si cambia, se limpian los datos viejos y se carga la semilla nueva
const VERSION_DATOS = '2';
if (localStorage.getItem('lc_version') !== VERSION_DATOS) {
  Object.keys(localStorage)
    .filter((clave) => clave.startsWith('lc_'))
    .forEach((clave) => localStorage.removeItem(clave));
  localStorage.setItem('lc_version', VERSION_DATOS);
}

// Lee una clave de localStorage; si no existe (null) devuelve los datos iniciales
const leerGuardado = (clave, inicial) => {
  const guardado = localStorage.getItem(clave);
  if (guardado === null) return inicial;
  try {
    return JSON.parse(guardado);
  } catch {
    return inicial;
  }
};

const PAGINAS_CONDUCTOR = [
  'dash_conductor',
  'co_parada',
  'co_checklist',
  'co_gps',
  'co_vehiculo',
  'co_novedad',
  'co_mecanico',
  'co_historial'
];

const PAGINAS_CLIENTE = [
  'dash_cliente',
  'cl_servicios',
  'cl_cotizacion',
  'cl_solicitar',
  'cl_seguimiento',
  'cl_pagos',
  'cl_soporte'
];

const PAGINAS_ADMIN = [
  'dash_admin',
  'ad_servicios',
  'ad_asignaciones',
  'ad_conductores',
  'ad_vehiculos',
  'ad_clientes',
  'ad_reportes',
  'ad_configuracion'
];

export default function App() {
  // Sesión guardada (lc_sesion): así F5 no cierra la sesión ni cambia de pantalla
  const [usuarioActual, setUsuarioActual] = useState(() => {
    const sesion = leerGuardado('lc_sesion', null);
    return sesion ? sesion.usuarioActual : null;
  });
  const [page, setPage] = useState(() => {
    const sesion = leerGuardado('lc_sesion', null);
    return sesion && sesion.usuarioActual ? sesion.page : 'login';
  });
  const [role, setRole] = useState(() => {
    const sesion = leerGuardado('lc_sesion', null);
    return sesion && sesion.role ? sesion.role : '';
  });
  const [toast, setToast] = useState('');

  // Estados operativos compartidos (semilla inicial + localStorage)
  const [etapaActual, setEtapaActual] = useState(() => Number(leerGuardado('lc_etapa', 0)));
  const [inventario, setInventario] = useState(() => leerGuardado('lc_inventario', INVENTARIO_INICIAL));
  const [novedades, setNovedades] = useState(() => leerGuardado('lc_novedades', []));
  const [fallasMecanicas, setFallasMecanicas] = useState(() => leerGuardado('lc_fallas', []));

  // Estados del flujo del Cliente
  const [cotizacionSeleccionada, setCotizacionSeleccionada] = useState(null);
  const [serviciosCliente, setServiciosCliente] = useState(() => leerGuardado('lc_servicios', SERVICIOS_INICIALES));
  const [facturas, setFacturas] = useState(() => leerGuardado('lc_facturas', FACTURAS_INICIALES));
  const [ticketsSoporte, setTicketsSoporte] = useState(() => leerGuardado('lc_tickets', TICKETS_INICIALES));

  // Estados del Administrador (conductores, flota y clientes)
  const [conductoresLista, setConductoresLista] = useState(() => leerGuardado('lc_conductores', CONDUCTORES));
  const [vehiculosFlota, setVehiculosFlota] = useState(() => leerGuardado('lc_vehiculos', VEHICULOS_INICIALES));
  const [clientes, setClientes] = useState(() => leerGuardado('lc_clientes', CLIENTES_INICIALES));

  // Guarda automáticamente cualquier cambio en el navegador
  useEffect(() => {
    localStorage.setItem('lc_etapa', String(etapaActual));
    localStorage.setItem('lc_inventario', JSON.stringify(inventario));
    localStorage.setItem('lc_novedades', JSON.stringify(novedades));
    localStorage.setItem('lc_fallas', JSON.stringify(fallasMecanicas));
    localStorage.setItem('lc_servicios', JSON.stringify(serviciosCliente));
    localStorage.setItem('lc_facturas', JSON.stringify(facturas));
    localStorage.setItem('lc_tickets', JSON.stringify(ticketsSoporte));
    localStorage.setItem('lc_conductores', JSON.stringify(conductoresLista));
    localStorage.setItem('lc_vehiculos', JSON.stringify(vehiculosFlota));
    localStorage.setItem('lc_clientes', JSON.stringify(clientes));
  }, [
    etapaActual,
    inventario,
    novedades,
    fallasMecanicas,
    serviciosCliente,
    facturas,
    ticketsSoporte,
    conductoresLista,
    vehiculosFlota,
    clientes
  ]);

  // Guarda la sesión (usuario, pantalla y rol); si no hay usuario, la borra
  useEffect(() => {
    if (usuarioActual) {
      localStorage.setItem('lc_sesion', JSON.stringify({ usuarioActual, page, role }));
    } else {
      localStorage.removeItem('lc_sesion');
    }
  }, [usuarioActual, page, role]);

  const mostrarToast = (mensaje) => {
    setToast(mensaje);
    setTimeout(() => setToast(''), 3000);
  };

  // Registro público de clientes (queda en lc_clientes y puede iniciar sesión)
  const registrarCliente = (nuevoCliente) => {
    const correoLimpio = nuevoCliente.correo.toLowerCase();
    const existe = [...clientes, ...ADMINISTRADORES, ...conductoresLista].some(
      (u) => u.correo.toLowerCase() === correoLimpio
    );

    if (existe) {
      mostrarToast('Ese correo ya está registrado');
      return false;
    }

    setClientes([
      ...clientes,
      { ...nuevoCliente, id: `CLI-${Date.now()}`, ciudad: 'Bogotá D.C.', rol: 'cliente' }
    ]);
    setRole('cliente');
    mostrarToast('Cliente registrado. Ahora inicia sesión');
    return true;
  };

  // Login: valida admins (archivo), clientes registrados y conductores creados por el admin
  const doLogin = (correoIngresado, passwordIngresada) => {
    if (!role) {
      mostrarToast('Selecciona primero un rol');
      return;
    }

    let listaDelRol = [];
    if (role === 'cliente') listaDelRol = clientes;
    else if (role === 'conductor') listaDelRol = conductoresLista;
    else if (role === 'admin') listaDelRol = ADMINISTRADORES;

    const encontrado = listaDelRol.find(
      (u) =>
        u.correo &&
        u.password &&
        u.correo.toLowerCase() === correoIngresado.trim().toLowerCase() &&
        u.password === passwordIngresada
    );

    if (!encontrado) {
      mostrarToast(`Usuario no encontrado o contraseña incorrecta para ${role}`);
      return;
    }

    // En la sesión no se guarda la contraseña
    const sesionUsuario = { ...encontrado };
    delete sesionUsuario.password;
    setUsuarioActual(sesionUsuario);

    if (encontrado.rol === 'conductor') {
      setPage('dash_conductor');
    } else if (encontrado.rol === 'cliente') {
      setPage('dash_cliente');
    } else {
      setPage('dash_admin');
    }
  };

  const cerrarSesion = () => {
    setUsuarioActual(null);
    setRole('');
    setPage('login');
  };

  // ---------- Flujo Admin -> Conductor ----------

  // Asigna un servicio Pendiente a un conductor y vehículo Disponibles
  const asignarServicio = (codigoServicio, conductorId, placa, instrucciones) => {
    const servicio = serviciosCliente.find((s) => s.codigo === codigoServicio);
    const conductor = conductoresLista.find((c) => c.id === conductorId);
    const vehiculo = vehiculosFlota.find((v) => v.placa === placa);
    if (!servicio || !conductor || !vehiculo) return false;

    // El servicio pasa a Asignado con los datos reales del conductor y del vehículo
    setServiciosCliente(
      serviciosCliente.map((s) =>
        s.codigo === codigoServicio
          ? {
              ...s,
              estado: 'Asignado',
              conductorId: conductor.id,
              conductorNombre: conductor.nombre,
              vehiculoPlaca: vehiculo.placa,
              vehiculo: vehiculo.modelo,
              instrucciones: instrucciones || ''
            }
          : s
      )
    );

    // Conductor y vehículo quedan En ruta
    setConductoresLista(
      conductoresLista.map((c) => (c.id === conductor.id ? { ...c, estado: 'En ruta' } : c))
    );
    setVehiculosFlota(
      vehiculosFlota.map((v) => (v.placa === vehiculo.placa ? { ...v, estado: 'En ruta' } : v))
    );

    // Si no hay otro servicio en marcha, se reinicia la etapa y el checklist con el inventario del cliente
    const hayOtroEnMarcha = serviciosCliente.some((s) => s.estado === 'Asignado');
    if (!hayOtroEnMarcha) {
      setEtapaActual(0);
      if (servicio.articulos && servicio.articulos.length > 0) {
        setInventario(
          servicio.articulos.map((nombre, indice) => ({
            id: indice + 1,
            nombre,
            categoria: 'Declarado por el cliente',
            marcado: false
          }))
        );
      }
    }
    return true;
  };

  // Cierra el servicio: suma un viaje al conductor y libera conductor y vehículo
  const completarServicio = (servicio) => {
    setServiciosCliente(
      serviciosCliente.map((s) =>
        s.codigo === servicio.codigo ? { ...s, estado: 'Completado' } : s
      )
    );
    setConductoresLista(
      conductoresLista.map((c) =>
        c.id === servicio.conductorId
          ? { ...c, viajes: (c.viajes || 0) + 1, estado: 'Disponible' }
          : c
      )
    );
    // Si el vehículo quedó en Mantenimiento por una falla, no se libera
    setVehiculosFlota(
      vehiculosFlota.map((v) =>
        v.placa === servicio.vehiculoPlaca && v.estado === 'En ruta'
          ? { ...v, estado: 'Disponible' }
          : v
      )
    );
  };

  // Cambia la etapa; al llegar a la última (3) el servicio se completa
  const cambiarEtapa = (nuevaEtapa, servicio) => {
    if (nuevaEtapa >= 3 && servicio) {
      completarServicio(servicio);
      setEtapaActual(0);
      mostrarToast(`Servicio ${servicio.codigo} completado`);
      return;
    }
    setEtapaActual(nuevaEtapa);
  };

  // Etapa que se muestra según el estado del servicio (la etapa guardada solo aplica al Asignado)
  const etapaDeServicio = (servicio) => {
    if (!servicio) return 0;
    if (servicio.estado === 'Completado') return 3;
    if (servicio.estado === 'Asignado') return etapaActual;
    return 0;
  };

  // ---------- Datos derivados por rol ----------

  // Conductor: servicio asignado, vehículo real y datos frescos de la lista
  const esConductor = usuarioActual && usuarioActual.rol === 'conductor';
  const conductorVivo = esConductor
    ? conductoresLista.find((c) => c.id === usuarioActual.id) || usuarioActual
    : null;
  const servicioAsignado = esConductor
    ? serviciosCliente.find((s) => s.conductorId === usuarioActual.id && s.estado === 'Asignado')
    : null;
  const placaHabitual =
    conductorVivo && conductorVivo.vehiculoAsignado ? conductorVivo.vehiculoAsignado.split(' ')[0] : '';
  const placaConductor = servicioAsignado ? servicioAsignado.vehiculoPlaca : placaHabitual;
  const vehiculoActivo = vehiculosFlota.find((v) => v.placa === placaConductor) || null;
  // Usuario conductor enriquecido con la placa y ficha del vehículo que le dio el Administrador
  const usuarioConductor = esConductor
    ? {
        ...conductorVivo,
        placa: placaConductor || 'Sin asignar',
        vehiculo: vehiculoActivo ? vehiculoActivo.modelo : 'Sin vehículo',
        capacidad: vehiculoActivo ? vehiculoActivo.capacidad : 'Sin datos',
        soat: vehiculoActivo ? vehiculoActivo.soat : 'Sin datos',
        tecnomecanica: vehiculoActivo ? vehiculoActivo.tecno : 'Sin datos'
      }
    : null;

  // Cliente: solo ve sus propios servicios, facturas y tickets
  const esCliente = usuarioActual && usuarioActual.rol === 'cliente';
  const misServicios = esCliente
    ? serviciosCliente.filter((s) => s.clienteCorreo === usuarioActual.correo)
    : [];
  const misFacturas = esCliente
    ? facturas.filter((f) => f.clienteCorreo === usuarioActual.correo)
    : [];
  const servicioCliente =
    misServicios.find((s) => s.estado === 'Asignado') ||
    misServicios.find((s) => s.estado === 'Pendiente') ||
    misServicios.find((s) => s.estado === 'Completado') ||
    null;

  // Administrador: servicio en marcha que se monitorea en el panel
  const servicioMonitoreado = serviciosCliente.find((s) => s.estado === 'Asignado') || null;

  return (
    <div>
      {toast && (
        <div style={{
          position: 'fixed', bottom: '20px', right: '20px', zIndex: 999,
          background: 'var(--madera)', color: 'var(--blanco)',
          padding: '12px 18px', borderRadius: '10px',
          display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.2)'
        }}>
          <span className="material-symbols-outlined" style={{ color: 'var(--ocre)' }}>info</span>
          <span>{toast}</span>
        </div>
      )}

      {/* Módulo Autenticación */}
      {page === 'login' && (
        <Iniciosesion
          role={role}
          setRole={setRole}
          setPage={setPage}
          doLogin={doLogin}
        />
      )}

      {page === 'register' && (
        <Registrocliente
          setPage={setPage}
          registrarCliente={registrarCliente}
          mostrarToast={mostrarToast}
        />
      )}

      {page === 'recover' && (
        <Recuperacioncontrasena
          setPage={setPage}
          mostrarToast={mostrarToast}
        />
      )}

      {/* Módulo Completo del Conductor */}
      {PAGINAS_CONDUCTOR.includes(page) && usuarioActual && (
        <div>
          <HeaderConductor
            page={page}
            setPage={setPage}
            usuarioActual={usuarioConductor}
            cerrarSesion={cerrarSesion}
            mostrarToast={mostrarToast}
          />

          {page === 'dash_conductor' && (
            <PanelConductor
              usuarioActual={usuarioConductor}
              setPage={setPage}
              servicioActivo={servicioAsignado}
              etapaActual={etapaDeServicio(servicioAsignado)}
              inventario={inventario}
              novedades={novedades}
              fallasMecanicas={fallasMecanicas}
            />
          )}

          {page === 'co_parada' && (
            <ParadaActual
              setPage={setPage}
              servicioActivo={servicioAsignado}
              etapaActual={etapaDeServicio(servicioAsignado)}
              setEtapaActual={(nuevaEtapa) => cambiarEtapa(nuevaEtapa, servicioAsignado)}
              mostrarToast={mostrarToast}
            />
          )}

          {page === 'co_checklist' && (
            <ChecklistCarga
              setPage={setPage}
              servicioActivo={servicioAsignado}
              inventario={inventario}
              setInventario={setInventario}
              mostrarToast={mostrarToast}
            />
          )}

          {page === 'co_gps' && (
            <GpsNavegacion
              setPage={setPage}
              servicioActivo={servicioAsignado}
              usuarioActual={usuarioConductor}
              mostrarToast={mostrarToast}
            />
          )}

          {page === 'co_vehiculo' && (
            <MiVehiculo
              setPage={setPage}
              usuarioActual={usuarioConductor}
              servicioActivo={servicioAsignado}
              vehiculoActivo={vehiculoActivo}
              mostrarToast={mostrarToast}
            />
          )}

          {page === 'co_novedad' && (
            <ReportarNovedad
              setPage={setPage}
              servicioActivo={servicioAsignado}
              usuarioActual={usuarioConductor}
              novedades={novedades}
              setNovedades={setNovedades}
              mostrarToast={mostrarToast}
            />
          )}

          {page === 'co_mecanico' && (
            <ReportarProblemaMecanico
              setPage={setPage}
              usuarioActual={usuarioConductor}
              vehiculosFlota={vehiculosFlota}
              setVehiculosFlota={setVehiculosFlota}
              fallasMecanicas={fallasMecanicas}
              setFallasMecanicas={setFallasMecanicas}
              mostrarToast={mostrarToast}
            />
          )}

          {page === 'co_historial' && (
            <HistorialConductor
              setPage={setPage}
              usuarioActual={usuarioConductor}
              serviciosCliente={serviciosCliente}
            />
          )}
        </div>
      )}

      {/* Módulo Completo del Cliente */}
      {PAGINAS_CLIENTE.includes(page) && usuarioActual && (
        <div>
          <HeaderCliente
            page={page}
            setPage={setPage}
            usuarioActual={usuarioActual}
            cerrarSesion={cerrarSesion}
          />

          {page === 'dash_cliente' && (
            <PanelCliente
              usuarioActual={usuarioActual}
              setPage={setPage}
              servicioActivo={servicioCliente}
              etapaActual={etapaDeServicio(servicioCliente)}
              novedades={novedades}
              serviciosCliente={misServicios}
              facturas={misFacturas}
            />
          )}

          {page === 'cl_cotizacion' && (
            <Cotizacion
              setPage={setPage}
              setCotizacionSeleccionada={setCotizacionSeleccionada}
              mostrarToast={mostrarToast}
            />
          )}

          {page === 'cl_solicitar' && (
            <SolicitarServicio
              setPage={setPage}
              usuarioActual={usuarioActual}
              cotizacionSeleccionada={cotizacionSeleccionada}
              serviciosCliente={serviciosCliente}
              setServiciosCliente={setServiciosCliente}
              facturas={facturas}
              setFacturas={setFacturas}
              mostrarToast={mostrarToast}
            />
          )}

          {page === 'cl_seguimiento' && (
            <SeguimientoServicio
              setPage={setPage}
              servicioActivo={servicioCliente}
              etapaActual={etapaDeServicio(servicioCliente)}
              inventario={inventario}
              novedades={novedades}
              mostrarToast={mostrarToast}
            />
          )}

          {page === 'cl_servicios' && (
            <MisServicios
              setPage={setPage}
              usuarioActual={usuarioActual}
              serviciosCliente={misServicios}
              mostrarToast={mostrarToast}
            />
          )}

          {page === 'cl_pagos' && (
            <Pagos
              setPage={setPage}
              usuarioActual={usuarioActual}
              facturas={facturas}
              setFacturas={setFacturas}
              mostrarToast={mostrarToast}
            />
          )}

          {page === 'cl_soporte' && (
            <Soporte
              setPage={setPage}
              usuarioActual={usuarioActual}
              serviciosCliente={misServicios}
              ticketsSoporte={ticketsSoporte}
              setTicketsSoporte={setTicketsSoporte}
              mostrarToast={mostrarToast}
            />
          )}
        </div>
      )}

      {/* Módulo Completo del Administrador */}
      {PAGINAS_ADMIN.includes(page) && usuarioActual && (
        <div>
          <HeaderAdministrador
            page={page}
            setPage={setPage}
            usuarioActual={usuarioActual}
            cerrarSesion={cerrarSesion}
          />

          {page === 'dash_admin' && (
            <PanelAdministrador
              usuarioActual={usuarioActual}
              setPage={setPage}
              servicioMonitoreado={servicioMonitoreado}
              etapaActual={etapaDeServicio(servicioMonitoreado)}
              serviciosCliente={serviciosCliente}
              novedades={novedades}
              fallasMecanicas={fallasMecanicas}
              facturas={facturas}
              ticketsSoporte={ticketsSoporte}
              clientes={clientes}
            />
          )}

          {page === 'ad_servicios' && (
            <Servicios
              setPage={setPage}
              serviciosCliente={serviciosCliente}
              etapaActual={etapaActual}
              cambiarEtapa={cambiarEtapa}
              mostrarToast={mostrarToast}
            />
          )}

          {page === 'ad_asignaciones' && (
            <Asignaciones
              setPage={setPage}
              serviciosCliente={serviciosCliente}
              asignarServicio={asignarServicio}
              vehiculosFlota={vehiculosFlota}
              conductoresLista={conductoresLista}
              mostrarToast={mostrarToast}
            />
          )}

          {page === 'ad_conductores' && (
            <Conductores
              setPage={setPage}
              conductoresLista={conductoresLista}
              setConductoresLista={setConductoresLista}
              vehiculosFlota={vehiculosFlota}
              clientes={clientes}
              mostrarToast={mostrarToast}
            />
          )}

          {page === 'ad_vehiculos' && (
            <Vehiculos
              setPage={setPage}
              vehiculosFlota={vehiculosFlota}
              setVehiculosFlota={setVehiculosFlota}
              conductoresLista={conductoresLista}
              fallasMecanicas={fallasMecanicas}
              mostrarToast={mostrarToast}
            />
          )}

          {page === 'ad_clientes' && (
            <Clientes
              setPage={setPage}
              clientes={clientes}
              ticketsSoporte={ticketsSoporte}
              setTicketsSoporte={setTicketsSoporte}
              serviciosCliente={serviciosCliente}
              mostrarToast={mostrarToast}
            />
          )}

          {page === 'ad_reportes' && (
            <Reportes
              setPage={setPage}
              facturas={facturas}
              serviciosCliente={serviciosCliente}
              vehiculosFlota={vehiculosFlota}
              conductoresLista={conductoresLista}
              novedades={novedades}
              fallasMecanicas={fallasMecanicas}
              mostrarToast={mostrarToast}
            />
          )}

          {page === 'ad_configuracion' && (
            <Configuracion
              setPage={setPage}
              usuarioActual={usuarioActual}
              mostrarToast={mostrarToast}
            />
          )}
        </div>
      )}
    </div>
  );
}