# Grupo Ambiental Sur - Sitio Web Biotecnológico

Sitio web moderno para empresa de biotecnología con funcionalidades de contacto integradas.

## 🚀 Funcionalidades Implementadas

### ✅ WhatsApp Integration
- **Número configurado:** 549341451559
- **Botón flotante:** Disponible en todas las páginas
- **Botón en Home:** Sección CTA con mensaje predefinido
- **Botón en Contacto:** Envía automáticamente los datos del formulario

### ⚠️ EmailJS Integration
- **Estado:** Configurado pero requiere setup en EmailJS
- **Credenciales:** Public Key configurado
- **Archivo de configuración:** `src/config/emailjs.ts`
- **Ver:** `EMAILJS_SETUP.md` para instrucciones de configuración completa

### 🎨 Características del Sitio
- **Dark Mode:** Completamente implementado
- **Responsive Design:** Optimizado para todos los dispositivos
- **Animaciones:** Transiciones suaves y efectos hover
- **Navegación:** Router dinámico con páginas principales

## 📋 Páginas Disponibles
- **Home:** Página principal con hero, features, stats y CTA
- **Servicios:** Catálogo de servicios biotecnológicos
- **Nosotros:** Información de la empresa
- **Contacto:** Formulario con EmailJS y WhatsApp integration

## 🛠️ Tecnologías Utilizadas
- **React 19** con TypeScript
- **Vite** para desarrollo y build
- **Tailwind CSS** para estilos
- **React Router** para navegación
- **EmailJS** para envío de emails
- **WhatsApp Web API** para mensajería

## 🚀 Desarrollo

### Prerrequisitos
- Node.js 18+
- pnpm (recomendado) o npm

### Instalación
```bash
pnpm install
```

### Desarrollo
```bash
pnpm dev
```

### Build para Producción
```bash
pnpm build
```

## 📞 Configuración de Contacto

### WhatsApp (✅ Listo)
Los botones de WhatsApp están configurados y funcionando:
- Número: 549341451559
- Mensajes automáticos según el contexto

### EmailJS (⚠️ Requiere Setup)
Para activar el envío de emails:
1. Lee las instrucciones en `EMAILJS_SETUP.md`
2. Crea una cuenta en https://www.emailjs.com/
3. Configura un servicio y template
4. Actualiza los IDs en `src/config/emailjs.ts`

## 🐛 Debugging

### Console Logs Implementados
- **WhatsApp:** Logs en consola para cada acción
- **EmailJS:** Logs detallados del proceso de envío
- **Errores:** Manejo completo de errores con mensajes descriptivos

### Herramientas de Desarrollo
1. Abre Developer Tools (F12)
2. Ve a la pestaña Console
3. Interactúa con los botones para ver logs detallados

## 📱 Funcionalidades de Contacto

### Botón Flotante de WhatsApp
- Visible en todas las páginas
- Posición fija en esquina inferior derecha
- Animaciones y efectos hover
- Mensaje predefinido

### Formulario de Contacto
- Validación completa
- Envío por EmailJS y WhatsApp
- Estados de loading y success/error
- Campos: nombre, email, teléfono, empresa, asunto, mensaje

### Home Page CTA
- Botón "Iniciar Proyecto" → Navegación a /contacto
- Botón "Consulta por WhatsApp" → Mensaje directo

## 🔧 Archivos Importantes

- `src/config/emailjs.ts` - Configuración de EmailJS
- `src/components/WhatsAppFloat.tsx` - Botón flotante
- `src/pages/Contacto.tsx` - Formulario principal
- `src/pages/Home.tsx` - Página de inicio
- `EMAILJS_SETUP.md` - Guía de configuración

## 📊 Estado del Proyecto

- **WhatsApp Integration:** ✅ 100% Funcional
- **EmailJS Integration:** ⚠️ 80% (requiere configuración externa)
- **UI/UX:** ✅ 100% Completo
- **Responsive Design:** ✅ 100% Implementado
- **Dark Mode:** ✅ 100% Funcional

---

**Nota:** Para que EmailJS funcione completamente, es necesario seguir las instrucciones en `EMAILJS_SETUP.md` y configurar el servicio en la plataforma de EmailJS.
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
