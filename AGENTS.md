# AGENTS.md — Grupo Ambiental Sur

Documento de referencia para agentes IA (opencode, Cursor, Claude Code) y desarrolladores trabajando en el proyecto. Incluye stack, convenciones, contexto del negocio, y guidelines de qué hacer / qué evitar.

> **Cómo usar este documento**: pegalo (o referencialo) al inicio de cada sesión con un agente IA, antes del prompt específico de la tarea. Asegura que el agente conozca el contexto y siga las convenciones del proyecto.

---

## 1. Contexto del negocio

**Grupo Ambiental Sur** es una empresa argentina, **distribuidor oficial de Spill Genie 3T** (https://www.spill-genie.com / http://www.3tremediation.com) en Argentina, fundada en 2025.

Spill Genie 3T es un fabricante estadounidense de productos **bio-enzimáticos** para limpieza, absorción y remediación de hidrocarburos en operaciones industriales. Listado por US EPA en el National Contingency Plan (NCP).

### Productos reales del catálogo (4)

Los productos del sitio son productos reales del fabricante. Los PDFs en `/public/pdfs/` son las fichas técnicas oficiales (en español).

| Producto | Categoría | PDF |
|---|---|---|
| **SpillSorb** | Absorbente con bacterias | `3TCPSpillSorb Tech Sheet 2017-1, Spanish.pdf` |
| **Ultimate 3X** | Desengrasante bio-enzimático con tecnología DST | `3TCPUltimate 3X  Tech Sheet 2015-1 Spanish.pdf` |
| **GreenCat** | Limpiador/mordiente pH bajo | `3TCPGreenCat Tech Sheet 2015-1  Spanish final.pdf` |
| **Pull It Out** | Removedor de manchas secas hidrocarburos | `3TCPPull It Out Tech Sheet 2015-1Spanish.pdf` |

⚠️ **Importante**: NO inventar nombres de productos. NO usar nombres como "Bioremediador X", "Rhizo Plus" — esos fueron placeholders que ya se eliminaron. Los productos son los 4 reales del fabricante.

### Servicios reales (2)

1. **Cotización online** — el cliente llena el formulario de `/contacto` con info detallada, BioTech responde manualmente con precios y disponibilidad.
2. **Análisis de factibilidad** — el cliente describe su caso (tipo de contaminante, volumen, ubicación), BioTech prepara análisis técnico de producto + dosificación + tiempos.

⚠️ Los servicios genéricos viejos (Investigación y Desarrollo, Bioproducción, Biotecnología Agrícola, etc.) **ya no aplican**. Si los encontrás en el código, es deuda técnica a limpiar.

### Datos de empresa

- **Año fundación**: 2025
- **Tagline**: "Distribuidor oficial Spill Genie 3T en Argentina"
- **Cobertura**: nacional (Argentina)
- **Tel**: +54 9 341 451559 (Rosario, a confirmar con cliente)
- **Dominio producción**: `https://www.biotech.com.ar/` (con `www`, el apex redirige)
- **DNS**: gestionado en MESI (panel.sinspam.com) — apex apunta a Vercel via A record `216.198.79.1`, www via CNAME único de Vercel
- **Correo**: gestionado en MESI (registros MX intactos)
- **Hosting sitio**: Vercel

---

## 2. Stack tecnológico

| Capa | Tecnología | Versión |
|---|---|---|
| Framework | React | 19.1 |
| Lenguaje | TypeScript (strict) | ~5.8 |
| Bundler | Vite | 7.x |
| Estilos | Tailwind CSS (class-based dark) | 3.4.17 |
| Animaciones | Framer Motion | 12.x |
| Routing | React Router DOM | 7.x |
| Formularios | React Hook Form + Zod | 7.x / 4.x |
| Email | EmailJS (`@emailjs/browser`) | 4.x |
| Iconos | Lucide React | 1.x |
| SEO | react-helmet-async | 3.x |
| Package manager | **pnpm** (no npm, no yarn) | — |
| Deploy | Vercel | — |

### Path alias

```
@/ → ./src/
```

Definido en `vite.config.ts` (resolve.alias) y `tsconfig.app.json` (paths). **Usar siempre `@/`** para imports dentro de `src/`, no rutas relativas.

### Scripts

```bash
pnpm dev        # Servidor dev en http://localhost:5173
pnpm build      # tsc -b && vite build
pnpm lint       # ESLint
pnpm preview    # Preview del build
```

### Variables de entorno (`.env.local`)

| Variable | Uso |
|---|---|
| `VITE_EMAILJS_SERVICE_ID` | Service ID de EmailJS |
| `VITE_EMAILJS_TEMPLATE_ID` | Template ID de EmailJS |
| `VITE_EMAILJS_PUBLIC_KEY` | Public key de EmailJS |
| `VITE_WHATSAPP_NUMBER` | Número WhatsApp internacional sin `+` |
| `VITE_CONTACT_EMAIL` | Email destino del form |
| `VITE_PREVIEW_MODE` | (Opcional) `true` para mostrar banner de "borrador" |

⚠️ Vite expone al cliente **solo** variables con prefijo `VITE_`. La private key de EmailJS NUNCA va en el frontend.

---

## 3. Estructura del proyecto

```
biotech/
├── index.html              # Entry HTML — meta tags estáticos + schema.org
├── package.json
├── vite.config.ts
├── tailwind.config.js      # Paleta primary/secondary/accent/neutral, fonts, animaciones
├── tsconfig.app.json
├── AGENTS.md               # Este archivo
│
├── public/
│   ├── favicon.svg
│   ├── og-image.jpg
│   ├── twitter-image.jpg
│   ├── robots.txt
│   ├── sitemap.xml         # /, /productos, /servicios, /acerca-de, /contacto
│   ├── images/
│   │   └── productos/      # SVGs / WebPs de productos
│   └── pdfs/               # Fichas técnicas Spill Genie (4 PDFs)
│
└── src/
    ├── main.tsx            # Entry React (StrictMode + HelmetProvider)
    ├── App.tsx             # Router + ThemeProvider + Layout global
    ├── index.css           # Tailwind directives + globals
    │
    ├── config/             # Configuración (lee de env vars)
    │   ├── contact.ts      # WhatsApp number, email, helpers
    │   └── emailjs.ts      # IDs de EmailJS desde env vars
    │
    ├── contexts/
    │   ├── theme.ts        # Tipos + createContext
    │   └── ThemeContext.tsx # ThemeProvider (localStorage + prefers-color-scheme)
    │
    ├── hooks/
    │   └── useTheme.ts
    │
    ├── data/               # ⭐ Single source of truth de contenido tipado
    │   ├── productos.ts    # 4 productos Spill Genie + categorías
    │   ├── servicios.ts    # 2 servicios (cotización + factibilidad)
    │   ├── empresa.ts      # Historia, contacto, tagline
    │   ├── carousel.ts     # Items del carousel hero
    │   └── equipo.ts       # (Si aplica, datos del equipo)
    │
    ├── components/
    │   ├── Navbar.tsx              # Nav fija con dark mode toggle
    │   ├── Carousel.tsx            # Carousel genérico
    │   ├── SEO.tsx                 # Meta tags dinámicos via react-helmet-async
    │   ├── WhatsAppFloat.tsx       # Botón flotante WhatsApp
    │   │
    │   ├── layout/
    │   │   └── Footer.tsx          # Footer con nav, contacto, redes
    │   │
    │   ├── sections/
    │   │   ├── SectionContainer.tsx # Wrapper max-w-7xl + padding
    │   │   └── SectionHero.tsx      # Hero de página interna
    │   │
    │   └── ui/                     # Primitivos reutilizables
    │       ├── Button.tsx          # Polimórfico (button | Link)
    │       ├── Card.tsx            # Card con icono + título + descripción
    │       ├── Icon.tsx            # Wrapper type-safe de Lucide
    │       ├── MotionFadeIn.tsx    # Wrapper Framer Motion fade-up on viewport
    │       └── ProductoCard.tsx    # Card de producto con CTA a PDF + contacto
    │
    └── pages/
        ├── Home.tsx                # Landing
        ├── Productos.tsx           # Catálogo filtrable
        ├── FichaTecnicaViewer.tsx  # Visor de PDF con iframe + watermark
        ├── Servicios.tsx           # 2 servicios
        ├── AcercaDe.tsx            # Historia + cobertura + exclusividad
        ├── Contacto.tsx            # Form RHF + Zod + EmailJS + WhatsApp
        └── NotFound.tsx
```

---

## 4. Rutas

| Ruta | Componente | Descripción |
|---|---|---|
| `/` | `Home` | Landing |
| `/productos` | `Productos` | Catálogo |
| `/fichas/:slug` | `FichaTecnicaViewer` | Visor de PDF |
| `/servicios` | `Servicios` | 2 servicios |
| `/acerca-de` | `AcercaDe` | Historia, cobertura, exclusividad |
| `/contacto` | `Contacto` | Form |
| `*` | `NotFound` | 404 |

**Orden del menú** (cliente confirmó): Inicio → Productos → Servicios → Acerca de → Contacto.

---

## 5. Sistema de diseño

### Paleta (Tailwind custom)

| Color | Uso | Base #500 |
|---|---|---|
| `primary` | Verde científico — CTAs, branding | `#10b981` |
| `secondary` | Azul científico — acentos | `#3b82f6` |
| `accent` | Turquesa innovación | `#14b8a6` |
| `neutral` | Grises | `#737373` |

⚠️ **No usar** `emerald-*`, `green-*`, `blue-*` directos. Usar siempre `primary-*`, `secondary-*`, `accent-*`, `neutral-*`. Si encontrás clases default de Tailwind para colores, reemplazar por la paleta custom.

### Tipografía

| Clase | Fuente | Uso |
|---|---|---|
| `font-display` | Poppins 700-800 | Títulos hero |
| `font-heading` | Poppins 600 | Subtítulos, h1-h3 |
| `font-body` | Inter 400 | Texto general |
| `font-body-semibold` | Inter 600 | Énfasis en body |

### Tamaños tipográficos custom

`text-hero`, `text-display`, `text-h1`, `text-h2`, `text-h3` (definidos en `tailwind.config.js`).

### Dark mode

- Estrategia: `class` (Tailwind `darkMode: 'class'`)
- Persistencia: `localStorage` key `biotech-theme`
- Fallback: `prefers-color-scheme`
- Toggle: en Navbar (desktop y mobile)
- **Siempre** proveer variantes `dark:` para colores de fondo, texto, bordes en componentes nuevos.

### Animaciones

- `MotionFadeIn` (preferido) — wrapper Framer Motion con fade + slide-up on viewport entry
- Animaciones Tailwind disponibles: `animate-float`, `animate-pulse-slow`, `animate-fade-in-up`

---

## 6. Componentes UI clave

### `<Button>` — `@/components/ui/Button`

Polimórfico: renderiza `<button>` o `<Link>` según props.

```tsx
<Button variant="primary" size="lg">Click me</Button>
<Button to="/contacto" variant="outline" size="md">Contactanos</Button>
```

Variants: `primary`, `secondary`, `outline`, `ghost`. Sizes: `sm`, `md`, `lg`.

### `<Card>` — `@/components/ui/Card`

```tsx
<Card iconName="flaskConical" title="Título" description="Descripción" />
```

### `<Icon>` — `@/components/ui/Icon`

Wrapper type-safe de Lucide. **Los iconName son camelCase** (no kebab-case):

```tsx
<Icon name="flaskConical" className="w-6 h-6" />  // ✅
<Icon name="flask-conical" />                     // ❌
```

Iconos disponibles (mapeados en `iconMap`):
`badgeCheck`, `briefcaseBusiness`, `circleCheck`, `clock3`, `atSign`, `factory`, `flaskConical`, `globe`, `heart`, `leaf`, `lightbulb`, `mail`, `mapPin`, `menu`, `messageCircle`, `messageSquare`, `microscope`, `moon`, `phone`, `shieldCheck`, `circleDashed`, `share2`, `slidersHorizontal`, `sprout`, `sun`, `x`, `zap`, `eye`, `fileText`.

**Para agregar un icono nuevo**: importar de `lucide-react`, agregar al `iconMap` en `Icon.tsx`. Si solo se usa una vez, también es válido importar directamente de `lucide-react` sin pasar por el wrapper.

### `<SEO>` — `@/components/SEO`

```tsx
<SEO
  title="Productos"
  description="..."
  path="/productos"
/>
```

### `<MotionFadeIn>` — `@/components/ui/MotionFadeIn`

```tsx
<MotionFadeIn delay={0.2} y={30}>
  <SomeContent />
</MotionFadeIn>
```

Para stagger en grids: `delay={index * 0.1}`.

### `<SectionContainer>` y `<SectionHero>`

Wrappers de secciones. Usar siempre estos en lugar de hardcodear `max-w-7xl`, padding, etc.

---

## 7. Flujo de navegación contextual

El form de `/contacto` lee `location.state` para pre-cargar asunto y mensaje:

```tsx
// Desde una card de Producto
<Link to="/contacto" state={{ producto: producto.nombre }}>Consultar</Link>

// Desde una card de Servicio
<Link to="/contacto" state={{ servicio: servicio.titulo }}>Solicitar</Link>
```

En `Contacto.tsx`, esto se procesa con `useLocation()` y los helpers `whatsappMessages.fromProducto()` / `fromService()` de `@/config/contact`.

**No crear formularios nuevos** en otras páginas — usar este patrón y reutilizar `/contacto`.

---

## 8. Convenciones de código

### TypeScript

- **Strict mode**, `noUnusedLocals`, `noUnusedParameters` activos
- `verbatimModuleSyntax: true` → usar `import type { ... }` para tipos
- Cero `any`. Si hay datos sin tipo conocido, usar `unknown` y narrow después
- Interfaces para props de componentes, exportadas si se reutilizan

### Componentes React

- Functional components con `React.FC<Props>`
- Props tipadas con interface explícita
- Si una prop es opcional, marcar con `?` en la interface
- Sin default exports anónimos — usar nombre explícito

### Estilos

- Tailwind utility-first
- Dark mode con prefijo `dark:`
- Usar paleta custom (`primary-*`, etc.), no defaults de Tailwind
- No CSS modules ni styled-components

### Imports

- Path alias `@/` para todo dentro de `src/`
- Orden sugerido: librerías externas → componentes/hooks → tipos → assets

### Datos

- Contenido en `src/data/` con interfaces exportadas
- Cada archivo data exporta tipos + arrays/objetos
- No hardcodear contenido dentro del JSX — siempre en `data/`

---

## 9. Guidelines para agentes IA

Esta sección es la más importante para vos. Reglas de comportamiento al trabajar en este proyecto.

### 9.1 Antes de empezar cualquier tarea

1. **Confirmar el branch**: hacer `git status` y avisar si el árbol está sucio o si estamos en `main`.
2. **No empezar a cambiar cosas sin confirmar** si la tarea tiene ambigüedad.
3. **Listar los archivos que vas a tocar** antes de tocarlos, para que el humano pueda intervenir si algo está fuera del alcance.

### 9.2 Qué hacer ✅

- **Hacer exactamente lo que se pide**, ni más ni menos
- **Verificar** con `npm run build` y `npm run lint` después de cambios significativos
- **Reportar** archivos modificados/creados/borrados al terminar
- **Usar `@/`** para imports dentro de `src/`
- **Usar la paleta custom** (`primary-*`, `secondary-*`, etc.)
- **Tipar todo**, cero `any`
- **Mantener dark mode** en todo componente nuevo
- **Reutilizar componentes existentes** (Button, Card, Icon, SectionContainer, etc.) antes de crear nuevos
- **Validar formularios con Zod** si hay alguno nuevo (ya está instalado)

### 9.3 Qué evitar ❌

- **No inventar contenido** (productos, números, fechas, ubicaciones). Si falta info, marcar como "Pendiente de confirmación con cliente" o consultar antes
- **No agregar funcionalidades que no se pidieron** explícitamente. Si te parece buena idea sumar algo, **proponerlo antes de hacerlo**
- **No instalar dependencias nuevas** sin avisar y justificar
- **No crear formularios nuevos** — el form de contacto en `/contacto` se reutiliza vía `location.state`
- **No usar nombres genéricos de productos** ("Bioremediador X", "Rhizo Plus") — los productos son los 4 de Spill Genie 3T
- **No usar adjetivos comerciales vacíos** ("innovador", "excelente", "líder", "pioneros", "soluciones de vanguardia"). El tono es técnico-profesional, basado en hechos verificables
- **No usar `emerald-*`, `green-*`, `blue-*`** directos de Tailwind. Usar la paleta custom
- **No usar npm o yarn** — el gestor es `pnpm`
- **No commitear `.env.local`** ni keys
- **No hardcodear URLs del dominio viejo** (`biotech-lac.vercel.app`). Usar `www.biotech.com.ar`
- **No tocar `Contacto.tsx`** a menos que la tarea lo pida explícitamente — está estable

### 9.4 Convenciones de tono del contenido

Cuando escribas o reescribas textos del sitio:

| ❌ Evitar | ✅ Preferir |
|---|---|
| "Soluciones innovadoras" | "Productos bio-enzimáticos listados por US EPA" |
| "Excelencia en cada proyecto" | "Asesoramiento técnico desde la evaluación inicial" |
| "Tecnología de vanguardia" | "Tecnología DST (Drop Surface Tension)" |
| "Pioneros del mercado" | "Distribuidor oficial Spill Genie 3T en Argentina" |
| "Soluciones a medida" | (omitir, redundante) |

El sitio se dirige a un público B2B técnico (ingenieros, técnicos ambientales, jefes de mantenimiento de industrias). El tono debe ser **directo, técnico, sin marketing**.

### 9.5 Si la tarea toca contenido inventado existente

El sitio tiene deuda de contenido (textos placeholder, números inventados, casos de éxito ficticios). Si encontrás esto:

- Marcarlo en el reporte
- Si la tarea lo pide explícitamente, reemplazarlo por placeholder honesto ("Pendiente de confirmación") o info verificable sobre Spill Genie 3T
- No reemplazar inventos viejos por inventos nuevos

### 9.6 Si encontrás duplicación o deuda técnica

Reportarla pero **no arreglarla** a menos que la tarea actual lo justifique. Mejor mantener el scope chico y reportar al final.

### 9.7 Antes de commitear

- `npm run build` debe pasar sin errores
- `npm run lint` debe pasar
- `grep -r "biotech-lac.vercel.app" src/ public/ index.html` debe estar vacío (excepto en `.md`)
- `grep -rn "console\." src/` no debería tener `console.log` (solo errores justificados)
- Mensajes de commit en formato `tipo: descripción` (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`)

### 9.8 Workflow de Git

- Rama por iteración: `git checkout -b feature/lo-que-sea`
- Push de la rama → Vercel genera preview deploy con URL única
- Merge a `main` solo después de validar el preview
- Vercel deploya automáticamente a producción al pushear `main`

---

## 10. Tareas comunes — patrones de cómo hacerlas

### Agregar un producto al catálogo

1. Editar `src/data/productos.ts` agregando el objeto a `productos[]`
2. Asegurar campos: `id`, `slug`, `nombre`, `marca`, `descripcionCorta`, `descripcionLarga`, `imagen`, `pdfUrl`, `categoria`, `aplicaciones`, `caracteristicas`, `presentaciones`
3. Subir imagen a `public/images/productos/{slug}.webp`
4. Subir PDF a `public/pdfs/{nombre}.pdf`
5. Actualizar `sitemap.xml` si corresponde
6. Build + lint + commit

### Agregar una categoría de producto

1. Extender el tipo `ProductoCategoria` en `productos.ts`
2. Agregar al array `categorias` el nuevo `{ id, label }`
3. El filtro en `Productos.tsx` se actualiza solo (mapea ese array)

### Agregar un servicio

1. Editar `src/data/servicios.ts`
2. Renderizado automático en `Servicios.tsx`
3. Si requiere CTA al form, usar `<Link to="/contacto" state={{ servicio: titulo }}>`

### Cambiar texto del Home

Editar directamente `src/pages/Home.tsx` o el archivo de data correspondiente en `src/data/`. Si el texto está hardcodeado en JSX y no aplica a un componente reutilizable, conviene moverlo a un archivo data.

### Crear página nueva

1. Crear `src/pages/NombrePagina.tsx`
2. Importar y usar `<SEO>`, `<SectionHero>`, `<SectionContainer>`, `<MotionFadeIn>`
3. Agregar la ruta en `src/App.tsx`
4. Agregar el link en `Navbar.tsx` y `Footer.tsx` si corresponde
5. Agregar URL al `sitemap.xml`

---

## 11. Deuda técnica conocida

(Lista actualizada de cosas no críticas pero a limpiar en algún momento)

- **Archivos duplicados en raíz**: `contact.ts` y `emailjs.ts` en la raíz son copias viejas. Los reales están en `src/config/`. Borrar los de raíz.
- **Env files redundantes**: `.env.local.example` y `env.local.example.txt` son lo mismo. Mantener uno.
- **CSS duplicado**: en `index.css` hay clases definidas dos veces (`.font-display`, `.shadow-luxury`, etc.) con valores ligeramente distintos. La segunda definición sobreescribe la primera.
- **OG/Twitter images** en `public/` pesan ~150 bytes — son placeholders.
- **Logo placeholder**: en Navbar y Footer hay un cuadrado con `BT`. Reemplazar por logo real cuando se tenga.
- **Imágenes de productos**: actualmente SVGs genéricos en `public/images/productos/`. Reemplazar por fotos reales del fabricante o cliente.

---

## 12. Recursos externos relevantes

- **Spill Genie 3T (fabricante)**: https://www.spill-genie.com / http://www.3tremediation.com
- **Vercel project**: deploys automáticos desde push a `main`
- **Dominio**: NIC.ar registró `biotech.com.ar` (cliente)
- **DNS**: gestionado en MESI (panel.sinspam.com → Zona DNS)
- **Correo**: MESI (registros MX intactos)
- **EmailJS dashboard**: https://dashboard.emailjs.com (Allowed Origins debe incluir `biotech.com.ar` y `www.biotech.com.ar`)

---

## 13. Contacto del proyecto

- **Dev**: maraglianovittorio
- **Cliente**: BioTech (Rosario, Argentina) — distribuidor Spill Genie 3T

---

**Última actualización**: post-configuración de dominio + DNS en MESI. El sitio está en producción en `https://www.biotech.com.ar/` con SSL.
