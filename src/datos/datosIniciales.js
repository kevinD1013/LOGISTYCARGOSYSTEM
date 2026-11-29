export const VEHICULOS_INICIALES = [
  {
    placa: 'ABC-123',
    modelo: 'Ford F-350 Estacas',
    anio: '2022',
    capacidad: '3.5 Ton · 18 m³',
    soat: 'Vigente · Ago 2027',
    tecno: 'Vigente · Sep 2027',
    conductorFijo: 'Giovanny gonzalez',
    kilometraje: '37.800 km',
    estado: 'Disponible'
  },
  {
    placa: 'XYZ-789',
    modelo: 'Chevrolet NPR (3.5 Ton)',
    anio: '2023',
    capacidad: '3.5 Ton · 22 m³',
    soat: 'Vigente · Ago 2027',
    tecno: 'Vigente · Sep 2027',
    conductorFijo: 'Javier Morales',
    kilometraje: '48.320 km',
    estado: 'Disponible'
  },
  {
    placa: 'KLM-456',
    modelo: 'Furgón NHR (2.5 Ton)',
    anio: '2022',
    capacidad: '2.5 Ton · 16 m³',
    soat: 'Vigente · May 2027',
    tecno: 'Vigente · Jun 2027',
    conductorFijo: 'Carlos Méndez',
    kilometraje: '61.910 km',
    estado: 'Disponible'
  },
  {
    placa: 'JTR-912',
    modelo: 'Camión FVR (6.0 Ton)',
    anio: '2024',
    capacidad: '6.0 Ton · 36 m³',
    soat: 'Vigente · Nov 2027',
    tecno: 'Vigente · Dic 2027',
    conductorFijo: 'Andrés Villalobos',
    kilometraje: '29.450 km',
    estado: 'Disponible'
  },
  {
    placa: 'WQP-304',
    modelo: 'Chevrolet NKR (3.0 Ton)',
    anio: '2021',
    capacidad: '3.0 Ton · 19 m³',
    soat: 'Vigente · Mar 2027',
    tecno: 'Vigente · Abr 2027',
    conductorFijo: 'Sin asignar',
    kilometraje: '84.105 km',
    estado: 'Mantenimiento'
  }
];

// Cliente de prueba para poder iniciar sesión como Cliente desde el primer momento
export const CLIENTES_INICIALES = [
  {
    id: 'CLI-01',
    nombre: 'Ana García',
    telefono: '315 742 8910',
    correo: 'ana.garcia@logisty.com',
    password: '123',
    ciudad: 'Bogotá D.C.',
    rol: 'cliente'
  }
];

export const SERVICIOS_INICIALES = [
  {
    codigo: 'SRV-2026-00852',
    tipo: 'Mudanza Residencial',
    titulo: 'Mudanza Residencial — Bogotá D.C.',
    fecha: '2026-11-25',
    franja: 'Mañana (07:00 AM - 11:00 AM)',
    origen: 'Cra 15 # 93-40, Apto 402 (Bogotá D.C.)',
    destino: 'Calle 127 # 45-12, Torre 3 (Bogotá D.C.)',
    vehiculo: 'Camión NPR (3.5 Ton)',
    articulos: [
      'Sofá modular 3 puestos',
      'Nevera Nevecón Samsung',
      'Comedor madera 6 puestos',
      'Cama Queen + Base cama',
      '14 Cajas selladas y etiquetadas'
    ],
    articulosCount: 5,
    valor: 335000,
    estado: 'Pendiente',
    notas: 'Ascensor de carga habilitado hasta las 5:00 PM',
    clienteNombre: 'Ana García',
    clienteCorreo: 'ana.garcia@logisty.com',
    clienteTelefono: '315 742 8910',
    conductorId: null,
    conductorNombre: 'Por asignar',
    vehiculoPlaca: ''
  },
  {
    codigo: 'SRV-2026-00815',
    tipo: 'Transporte de Carga Puntual',
    titulo: 'Transporte de Carga Puntual — Bogotá D.C.',
    fecha: '2026-10-28',
    franja: 'Tarde (01:00 PM - 05:00 PM)',
    origen: 'Av. El Dorado # 68C-61 (Bogotá D.C.)',
    destino: 'Cra 7 # 116-50 (Bogotá D.C.)',
    vehiculo: 'Furgón NHR (2.5 Ton)',
    articulos: [],
    articulosCount: 6,
    valor: 195000,
    estado: 'Completado',
    notas: '',
    clienteNombre: 'Ana García',
    clienteCorreo: 'ana.garcia@logisty.com',
    clienteTelefono: '315 742 8910',
    conductorId: 'COND-03',
    conductorNombre: 'Carlos Méndez',
    vehiculoPlaca: 'KLM-456'
  },
  {
    codigo: 'SRV-2026-00762',
    tipo: 'Mudanza Residencial',
    titulo: 'Mudanza Residencial — Chía / Sabana',
    fecha: '2026-09-14',
    franja: 'Mañana (07:00 AM - 11:00 AM)',
    origen: 'Calle 80 # 102-15 (Bogotá D.C.)',
    destino: 'Conjunto Robledal Casa 14 (Chía / Sabana)',
    vehiculo: 'Camión NPR (3.5 Ton)',
    articulos: [],
    articulosCount: 18,
    valor: 340000,
    estado: 'Completado',
    notas: '',
    clienteNombre: 'Ana García',
    clienteCorreo: 'ana.garcia@logisty.com',
    clienteTelefono: '315 742 8910',
    conductorId: 'COND-02',
    conductorNombre: 'Javier Morales',
    vehiculoPlaca: 'XYZ-789'
  }
];

export const FACTURAS_INICIALES = [
  {
    codigo: 'FAC-2026-0411',
    servicio: 'SRV-2026-00852',
    concepto: 'Mudanza Residencial (Bogotá D.C. → Bogotá D.C.)',
    fecha: '2026-11-25',
    monto: 335000,
    estado: 'Pendiente',
    clienteCorreo: 'ana.garcia@logisty.com'
  },
  {
    codigo: 'FAC-2026-0389',
    servicio: 'SRV-2026-00815',
    concepto: 'Transporte de Carga Puntual — Bogotá D.C.',
    fecha: '2026-10-28',
    monto: 195000,
    estado: 'Pagada',
    metodo: 'PSE · Débito bancario',
    clienteCorreo: 'ana.garcia@logisty.com'
  },
  {
    codigo: 'FAC-2026-0354',
    servicio: 'SRV-2026-00762',
    concepto: 'Mudanza Residencial (Bogotá → Chía)',
    fecha: '2026-09-14',
    monto: 340000,
    estado: 'Pagada',
    metodo: 'Tarjeta Crédito / Débito',
    clienteCorreo: 'ana.garcia@logisty.com'
  }
];

export const TICKETS_INICIALES = [
  {
    codigo: 'TKT-2026-0123',
    cliente: 'Ana García',
    clienteCorreo: 'ana.garcia@logisty.com',
    orden: 'SRV-2026-00762',
    categoria: 'Actualización de direcciones o inventario',
    asunto: 'Autorización de parqueadero en torre destino',
    mensaje: 'Ya quedó radicado el permiso en la portería para el camión NPR.',
    fecha: '20/11/2026',
    estado: 'Resuelto'
  }
];

export const INVENTARIO_INICIAL = [
  { id: 1, nombre: 'Sofá modular 3 puestos', categoria: 'Sala / Comedor', marcado: false },
  { id: 2, nombre: 'Nevera Nevecón Samsung', categoria: 'Electrodoméstico', marcado: false },
  { id: 3, nombre: 'Comedor madera 6 puestos', categoria: 'Sala / Comedor', marcado: false },
  { id: 4, nombre: 'Cama Queen + Base cama', categoria: 'Alcoba', marcado: false },
  { id: 5, nombre: '14 Cajas selladas y etiquetadas', categoria: 'Cajas / Embalaje', marcado: false }
];
