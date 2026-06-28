import { Link } from 'react-router-dom';
import Icon from '@/components/ui/Icon';
import { useTranslation } from 'react-i18next';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const { t } = useTranslation();

  return (
    <footer className="bg-neutral-950 text-neutral-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo/logo-icon.png" alt="Grupo Ambiental Sur Logo" className="w-9 h-9" />
              <span className="font-display text-2xl text-white">Grupo Ambiental Sur</span>
            </div>
            <p className="text-sm text-neutral-300 leading-relaxed">
              {t('footer.description')}
            </p>
          </div>

          <div>
            <h3 className="font-heading text-lg text-white mb-4">{t('footer.navigation')}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-primary-300 transition-colors">{t('navbar.home')}</Link></li>
              <li><Link to="/productos" className="hover:text-primary-300 transition-colors">{t('navbar.products')}</Link></li>
              <li><Link to="/servicios" className="hover:text-primary-300 transition-colors">{t('navbar.services')}</Link></li>
              <li><Link to="/acerca-de" className="hover:text-primary-300 transition-colors">{t('navbar.about')}</Link></li>
              <li><Link to="/contacto" className="hover:text-primary-300 transition-colors">{t('navbar.contact')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-lg text-white mb-4">{t('footer.contact')}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Icon name="mail" className="w-4 h-4 mt-0.5 text-primary-300" />
                <span>contacto@grupoambientalsur.com.ar</span>
              </li>
              <li className="flex items-start gap-2">
                <Icon name="phone" className="w-4 h-4 mt-0.5 text-primary-300" />
                <span>+54 9 341 5451559</span>
              </li>
              <li className="flex items-start gap-2">
                <Icon name="mapPin" className="w-4 h-4 mt-0.5 text-primary-300" />
                <span>Rosario, Santa Fe, Argentina</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
 
      <div className="border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-xs text-neutral-400 text-center">
          © {year} Grupo Ambiental Sur. {t('footer.rights')}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
