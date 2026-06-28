export interface EmpresaInfo {
  historia: {
    foundedYear: number;
    summary: string;
    body: string[];
  };
  contacto: {
    address: string;
    phone: string;
    hours: string;
  };
  tagline: string;
}

export const empresaInfo: EmpresaInfo = {
  historia: {
    foundedYear: 2025,
    summary: 'Distribuidor oficial de Spill Genie 3T en Argentina.',
    body: [
      'Grupo Ambiental Sur inicia sus operaciones en 2025 como distribuidor oficial en Argentina de la línea Spill Genie 3T, fabricada en Estados Unidos por 3T Remediation.',
      'Nuestro foco es la comercialización y asesoramiento técnico de productos bio-enzimáticos para limpieza, absorción y remediación de hidrocarburos en operaciones industriales.',
    ],
  },
  contacto: {
    address: 'Rosario, Santa Fe, Argentina',
    phone: '+54 9 341 451559',
    hours: 'Pendiente de confirmación',
  },
  tagline: 'Distribuidor oficial Spill Genie 3T en Argentina',
};