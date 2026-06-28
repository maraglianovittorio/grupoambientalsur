export interface Servicio {
  id: number;
  slug: string;
  titulo: string;
  descripcion: string;
  iconName: string;
  caracteristicas: string[];
}

export const servicios: Servicio[] = [
  {
    id: 1,
    slug: 'cotizacion-online',
    titulo: 'Cotización online',
    descripcion:
      'Solicitá una cotización personalizada de productos Spill Genie 3T. Mediante el formulario de contacto nos brindás la información detallada de tu requerimiento y respondemos con precios y disponibilidad.',
    iconName: 'fileText',
    caracteristicas: [
      'Cotización personalizada según volumen y aplicación',
      'Información de productos disponibles',
      'Detalles de logística y entrega',
    ],
  },
  {
    id: 2,
    slug: 'analisis-factibilidad',
    titulo: 'Análisis de factibilidad',
    descripcion:
      'Evaluamos tu caso específico y te indicamos qué producto y procedimiento aplicar. Mediante el formulario de contacto nos describís el tipo de contaminante, volumen, superficie y ubicación, y preparamos un análisis técnico.',
    iconName: 'microscope',
    caracteristicas: [
      'Evaluación del tipo y volumen de contaminante',
      'Recomendación de producto y dosificación',
      'Estimación de tiempos de aplicación',
    ],
  },
];

export interface ServicioContactoTema {
  value: string;
  label: string;
}

export const servicioContactoTemas: ServicioContactoTema[] = servicios.map((servicio) => ({
  value: servicio.titulo,
  label: servicio.titulo,
}));