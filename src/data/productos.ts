export type ProductoCategoria = 'absorbente' | 'desengrasante' | 'limpiador' | 'removedor';

export interface Producto {
  id: number;
  slug: string;
  nombre: string;
  marca: string;
  descripcionCorta: string;
  descripcionLarga: string;
  imagen: string;
  pdfUrl: string;
  categoria: ProductoCategoria;
  aplicaciones: string[];
  destacado?: boolean;
}

export const categorias: { id:ProductoCategoria ; label: string }[] = [
  { id: 'absorbente', label: 'Absorbentes' },
  { id: 'desengrasante', label: 'Desengrasantes' },
  { id: 'limpiador', label: 'Limpiadores' },
  { id: 'removedor', label: 'Removedores' },
];

export const productos: Producto[] = [
  {
    id: 1,
    slug: 'spillsorb',
    nombre: 'SpillSorb',
    marca: 'Spill Genie 3T',
    descripcionCorta:
      'Absorbente con bacterias aeróbicas para hidrocarburos. Absorbe y degrada simultáneamente.',
    descripcionLarga:
      'SpillSorb es un absorbente granulado que contiene bacterias aeróbicas seleccionadas para degradar hidrocarburos. Se aplica sobre el derrame, absorbe el contaminante y las bacterias inician la biodegradación in situ. Compatible con suelos, superficies pavimentadas y entornos marinos. Listado en el NCP de la US EPA.',
    imagen: '/images/productos/spillsorb.svg',
    pdfUrl: '/pdfs/3TCPSpillSorb Tech Sheet 2017-1, Spanish.pdf',
    categoria: 'absorbente',
    aplicaciones: ['Industria petroquímica', 'Estaciones de servicio', 'Talleres mecánicos', 'Derrames marinos'],
  },
  {
    id: 2,
    slug: 'ultimate-3x',
    nombre: 'Ultimate 3X',
    marca: 'Spill Genie 3T',
    descripcionCorta:
      'Desengrasante bio-enzimático con tecnología DST. Elimina grasa sin solventes.',
    descripcionLarga:
      'Ultimate 3X es un desengrasante concentrado que utiliza tecnología Drop Surface Tension (DST) para penetrar y levantar grasa e hidrocarburos de superficies sin el uso de solventes. Funciona en frío y no requiere enjuague con agua caliente. Biodegradable y seguro para uso en áreas con desagües.',
    imagen: '/images/productos/ultimate-3x.svg',
    pdfUrl: '/pdfs/3TCPUltimate 3X  Tech Sheet 2015-1 Spanish.pdf',
    categoria: 'desengrasante',
    aplicaciones: ['Plantas industriales', 'Equipos de perforación', 'Talleres mecánicos', 'Mantenimiento general'],
  },
  {
    id: 3,
    slug: 'greencat',
    nombre: 'GreenCat',
    marca: 'Spill Genie 3T',
    descripcionCorta:
      'Limpiador y mordiente de pH bajo. Prepara superficies metálicas para pintura.',
    descripcionLarga:
      'GreenCat es un limpiador y mordiente de pH bajo diseñado para limpieza industrial y preparación de superficies. Su formulación ácida remove grasa, aceite e hidrocarburos mientras deja la superficie lista para pintura o revestimiento. No daña metales ni superficies tratadas.',
    imagen: '/images/productos/greencat.svg',
    pdfUrl: '/pdfs/3TCPGreenCat Tech Sheet 2015-1  Spanish final.pdf',
    categoria: 'limpiador',
    aplicaciones: ['Mantenimiento industrial', 'Preparación de superficies', 'Limpieza de equipos', 'Plantas de proceso'],
  },
  {
    id: 4,
    slug: 'pull-it-out',
    nombre: 'Pull It Out',
    marca: 'Spill Genie 3T',
    descripcionCorta:
      'Removedor de manchas secas de hidrocarburos sobre superficies porosas y no porosas.',
    descripcionLarga:
      'Pull It Out remueve manchas de hidrocarburos ya secas e incrustadas en superficies porosas (concreto, asfalto, piedra) y no porosas. Su formulación bio-enzimática penetra la mancha, la levanta de la superficie y la degrada. No requiere agua a presión ni equipos especiales.',
    imagen: '/images/productos/pull-it-out.svg',
    pdfUrl: '/pdfs/3TCPPull It Out Tech Sheet 2015-1Spanish.pdf',
    categoria: 'removedor',
    aplicaciones: ['Estaciones de servicio', 'Estacionamientos', 'Pisos industriales', 'Pavimentos'],
  },
];