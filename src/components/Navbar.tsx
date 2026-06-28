import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useTheme } from '../hooks/useTheme';
import { Menu, Moon, Sun, X, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Navbar: React.FC = () => {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'es' ? 'en' : 'es');
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm z-50 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center" onClick={closeMenu}>
            <div className="flex items-center space-x-2">
              <img src="/logo/logo-icon.png" alt="Grupo Ambiental Sur Logo" className="w-8 h-8" />
              <span className="text-2xl font-bold text-secondary-800 dark:text-gray-100 tracking-tight transition-colors duration-200">
                Grupo Ambiental Sur
              </span>
            </div>
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-baseline space-x-6">
              <Link 
                to="/" 
                className={`px-4 py-2 rounded-lg text-sm font-medium uppercase tracking-wide transition-all duration-200 ${
                  isActive('/') 
                    ? 'text-primary-700 bg-primary-50 dark:bg-primary-900/20 dark:text-primary-400 border border-primary-200 dark:border-primary-700' 
                    : 'text-secondary-600 dark:text-gray-300 hover:text-secondary-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                {t('navbar.home')}
              </Link>
              <Link
                to="/productos"
                className={`px-4 py-2 rounded-lg text-sm font-medium uppercase tracking-wide transition-all duration-200 ${
                  isActive('/productos')
                    ? 'text-primary-700 bg-primary-50 dark:bg-primary-900/20 dark:text-primary-400 border border-primary-200 dark:border-primary-700'
                    : 'text-secondary-600 dark:text-gray-300 hover:text-secondary-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                {t('navbar.products')}
              </Link>
              <Link 
                to="/servicios" 
                className={`px-4 py-2 rounded-lg text-sm font-medium uppercase tracking-wide transition-all duration-200 ${
                  isActive('/servicios') 
                    ? 'text-primary-700 bg-primary-50 dark:bg-primary-900/20 dark:text-primary-400 border border-primary-200 dark:border-primary-700' 
                    : 'text-secondary-600 dark:text-gray-300 hover:text-secondary-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                {t('navbar.services')}
              </Link>
              <Link 
                to="/acerca-de" 
                className={`px-4 py-2 rounded-lg text-sm font-medium uppercase tracking-wide transition-all duration-200 ${
                  isActive('/acerca-de') 
                    ? 'text-primary-700 bg-primary-50 dark:bg-primary-900/20 dark:text-primary-400 border border-primary-200 dark:border-primary-700' 
                    : 'text-secondary-600 dark:text-gray-300 hover:text-secondary-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                {t('navbar.about')}
              </Link>
              <Link 
                to="/contacto" 
                className={`px-6 py-2 bg-primary-600 dark:bg-primary-700 text-white rounded-lg text-sm font-medium uppercase tracking-wide transition-all duration-200 hover:bg-primary-700 dark:hover:bg-primary-600 hover:shadow-md ${
                  isActive('/contacto') ? 'bg-primary-700 dark:bg-primary-600 shadow-md' : ''
                }`}
              >
                {t('navbar.contact')}
              </Link>
            </div>
            
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="p-2 rounded-lg text-secondary-600 dark:text-gray-300 hover:text-secondary-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 flex items-center gap-1 text-xs font-semibold uppercase tracking-wider"
              aria-label="Cambiar idioma / Change language"
            >
              <Globe className="w-4 h-4" />
              <span>{i18n.language}</span>
            </button>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-secondary-600 dark:text-gray-300 hover:text-secondary-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200"
              aria-label={theme === 'light' ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Mobile menu button and theme toggle */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Mobile Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="p-2 rounded-lg text-secondary-600 dark:text-gray-300 hover:text-secondary-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 flex items-center gap-1 text-xs font-semibold uppercase tracking-wider"
              aria-label="Cambiar idioma / Change language"
            >
              <Globe className="w-4 h-4" />
              <span>{i18n.language}</span>
            </button>

            {/* Mobile Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-secondary-600 dark:text-gray-300 hover:text-secondary-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200"
              aria-label={theme === 'light' ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
            </button>
            
            {/* Mobile Menu Button */}
            <button 
              onClick={toggleMenu}
              className="p-2 rounded-lg text-secondary-600 dark:text-gray-300 hover:text-secondary-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200"
              aria-label="Abrir menú"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 ease-in-out ${
          isMenuOpen 
            ? 'max-h-96 opacity-100 pb-6' 
            : 'max-h-0 opacity-0 overflow-hidden'
        }`}>
          <div className="pt-4 space-y-3">
            <Link 
              to="/" 
              onClick={closeMenu}
              className={`block px-4 py-3 rounded-lg text-sm font-medium uppercase tracking-wide transition-all duration-200 ${
                isActive('/') 
                  ? 'text-primary-700 bg-primary-50 dark:bg-primary-900/20 dark:text-primary-400 border border-primary-200 dark:border-primary-700' 
                  : 'text-secondary-600 dark:text-gray-300 hover:text-secondary-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              {t('navbar.home')}
            </Link>
            <Link
              to="/productos"
              onClick={closeMenu}
              className={`block px-4 py-3 rounded-lg text-sm font-medium uppercase tracking-wide transition-all duration-200 ${
                isActive('/productos')
                  ? 'text-primary-700 bg-primary-50 dark:bg-primary-900/20 dark:text-primary-400 border border-primary-200 dark:border-primary-700'
                  : 'text-secondary-600 dark:text-gray-300 hover:text-secondary-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              {t('navbar.products')}
            </Link>
            <Link 
              to="/servicios" 
              onClick={closeMenu}
              className={`block px-4 py-3 rounded-lg text-sm font-medium uppercase tracking-wide transition-all duration-200 ${
                isActive('/servicios') 
                  ? 'text-primary-700 bg-primary-50 dark:bg-primary-900/20 dark:text-primary-400 border border-primary-200 dark:border-primary-700' 
                  : 'text-secondary-600 dark:text-gray-300 hover:text-secondary-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              {t('navbar.services')}
            </Link>
            <Link 
              to="/acerca-de" 
              onClick={closeMenu}
              className={`block px-4 py-3 rounded-lg text-sm font-medium uppercase tracking-wide transition-all duration-200 ${
                isActive('/acerca-de') 
                  ? 'text-primary-700 bg-primary-50 dark:bg-primary-900/20 dark:text-primary-400 border border-primary-200 dark:border-primary-700' 
                  : 'text-secondary-600 dark:text-gray-300 hover:text-secondary-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              {t('navbar.about')}
            </Link>
            <Link 
              to="/contacto" 
              onClick={closeMenu}
              className={`block px-6 py-3 bg-primary-600 dark:bg-primary-700 text-white rounded-lg text-sm font-medium uppercase tracking-wide transition-all duration-200 hover:bg-primary-700 dark:hover:bg-primary-600 hover:shadow-md text-center ${
                isActive('/contacto') ? 'bg-primary-700 dark:bg-primary-600 shadow-md' : ''
              }`}
            >
              {t('navbar.contact')}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
