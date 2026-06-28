// Configuración de EmailJS — valores cargados desde variables de entorno.
// IMPORTANTE: Vite expone al cliente SOLO las variables que empiezan con VITE_.
// La PRIVATE KEY NUNCA va acá ni en el frontend.

const requireEnv = (key: string): string => {
  const value = import.meta.env[key];
  if (!value) {
    throw new Error(
      `Falta la variable de entorno ${key}. ` +
      `Creá un .env.local con esta variable o configurala en Vercel.`
    );
  }
  return value;
};

export const emailjsConfig = {
  serviceId: requireEnv('VITE_EMAILJS_SERVICE_ID'),
  templateId: requireEnv('VITE_EMAILJS_TEMPLATE_ID'),
  publicKey: requireEnv('VITE_EMAILJS_PUBLIC_KEY'),
} as const;
