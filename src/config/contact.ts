// Constantes de contacto — fuente única de verdad.

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER ?? '';
const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL ?? '';

export const contact = {
  whatsappNumber: WHATSAPP_NUMBER,
  email: CONTACT_EMAIL,
  whatsappUrl: (message: string): string =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
} as const;

export const whatsappMessages = {
  default: 'Hola, me interesa conocer más sobre los servicios de Grupo Ambiental Sur. ¿Podrían brindarme información?',
  fromHome: 'Hola, me interesa iniciar un proyecto con Grupo Ambiental Sur. ¿Podrían brindarme más información?',
  fromService: (servicio: string) =>
    `Hola, me interesa el servicio "${servicio}" de Grupo Ambiental Sur. ¿Podrían brindarme más información?`,
  fromProducto: (producto: string) =>
    `Hola, me interesa el producto "${producto}" de Grupo Ambiental Sur. ¿Podrían brindarme más información?`,
} as const;
