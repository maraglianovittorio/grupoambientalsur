/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Paleta Principal de Biotecnología (Verde Científico)
        primary: {
          50: '#ecfff4',   // Verde muy claro
          100: '#d1fae5',  // Verde claro
          200: '#a7f3d0',  // Verde suave
          300: '#6ee7b7',  // Verde medio
          400: '#34d399',  // Verde vibrante
          500: '#10b981',  // Verde principal
          600: '#059669',  // Verde oscuro
          700: '#047857',  // Verde profundo
          800: '#065f46',  // Verde muy oscuro
          900: '#064e3b'   // Verde máximo
        },
        // Paleta Secundaria (Azul Científico)
        secondary: {
          50: '#eff6ff',   // Azul muy claro
          100: '#dbeafe',  // Azul claro
          200: '#bfdbfe',  // Azul suave
          300: '#93c5fd',  // Azul medio
          400: '#60a5fa',  // Azul vibrante
          500: '#3b82f6',  // Azul principal
          600: '#2563eb',  // Azul oscuro
          700: '#1d4ed8',  // Azul profundo
          800: '#1e40af',  // Azul muy oscuro
          900: '#1e3a8a'   // Azul máximo
        },
        // Paleta de Acento (Turquesa Innovación)
        accent: {
          50: '#f0fdfa',   // Turquesa muy claro
          100: '#ccfbf1',  // Turquesa claro
          200: '#99f6e4',  // Turquesa suave
          300: '#5eead4',  // Turquesa medio
          400: '#2dd4bf',  // Turquesa vibrante
          500: '#14b8a6',  // Turquesa principal
          600: '#0d9488',  // Turquesa oscuro
          700: '#0f766e',  // Turquesa profundo
          800: '#115e59',  // Turquesa muy oscuro
          900: '#134e4a'   // Turquesa máximo
        },
        // Neutrales Sofisticados
        neutral: {
          50: '#fafafa',   // Gris muy claro
          100: '#f5f5f5',  // Gris claro
          200: '#e5e5e5',  // Gris suave
          300: '#d4d4d4',  // Gris medio
          400: '#a3a3a3',  // Gris
          500: '#737373',  // Gris principal
          600: '#525252',  // Gris oscuro
          700: '#404040',  // Gris profundo
          800: '#262626',  // Gris muy oscuro
          900: '#171717'   // Gris máximo
        }
      },
      fontFamily: {
        'display': ['Poppins', 'system-ui', 'sans-serif'],
        'body': ['Inter', 'system-ui', 'sans-serif'],
        'heading': ['Poppins', 'system-ui', 'sans-serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero': ['4rem', { lineHeight: '1.1', fontWeight: '700' }],
        'display': ['3.5rem', { lineHeight: '1.2', fontWeight: '600' }],
        'h1': ['2.5rem', { lineHeight: '1.3', fontWeight: '600' }],
        'h2': ['2rem', { lineHeight: '1.4', fontWeight: '500' }],
        'h3': ['1.5rem', { lineHeight: '1.5', fontWeight: '500' }],
      },
      boxShadow: {
        'luxury': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 10px 10px -5px rgb(0 0 0 / 0.04)',
        'premium': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
        'elevated': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -2px rgb(0 0 0 / 0.05)',
        'biotech': '0 4px 20px rgb(16 185 129 / 0.15)',
        'innovation': '0 8px 30px rgb(20 184 166 / 0.2)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in-up': 'fadeInUp 0.8s ease-out',
        'fade-in-down': 'fadeInDown 0.8s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backgroundImage: {
        'gradient-biotech': 'linear-gradient(135deg, #10b981 0%, #14b8a6 50%, #3b82f6 100%)',
        'gradient-hero': 'linear-gradient(135deg, #064e3b 0%, #10b981 50%, #14b8a6 100%)',
        'gradient-innovation': 'linear-gradient(45deg, #f0fdfa 0%, #ccfbf1 100%)',
      }
    },
  },
  plugins: [],
}
