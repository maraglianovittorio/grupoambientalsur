import { Link } from 'react-router-dom';
import type { Producto } from '@/data/productos';
import MotionFadeIn from './MotionFadeIn';
import Icon from './Icon';
import { useTranslation } from 'react-i18next';

interface ProductoCardProps {
  producto: Producto;
  index: number;
  onViewPdf: (url: string, title: string) => void;
}

const ProductoCard: React.FC<ProductoCardProps> = ({ producto, index, onViewPdf }) => {
  const { t, i18n } = useTranslation();
  
  const getLangImage = (path: string, lang: string) => {
    return path.replace('.svg', `-${lang}.svg`);
  };

  return (
    <MotionFadeIn delay={index * 0.05}>
      <article className="rounded-2xl overflow-hidden bg-white dark:bg-neutral-800 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-neutral-200 dark:border-neutral-700">
        <img
          src={getLangImage(producto.imagen, i18n.language)}
          alt={producto.nombre}
          loading="lazy"
          decoding="async"
          className="w-full aspect-video object-contain bg-neutral-50 dark:bg-neutral-700 p-4"
        />
        <div className="p-6 space-y-4">
          <p className="text-xs font-body-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
            {producto.marca}
          </p>
          <h3 className="font-heading text-h3 text-neutral-900 dark:text-neutral-100">{t(`products.${producto.slug}.nombre`, { defaultValue: producto.nombre })}</h3>
          <p className="font-body text-neutral-600 dark:text-neutral-300">{t(`products.${producto.slug}.descripcionCorta`, { defaultValue: producto.descripcionCorta })}</p>
          <div className="flex flex-wrap gap-2">
            {(t(`products.${producto.slug}.aplicaciones`, { returnObjects: true }) as string[] || producto.aplicaciones).map((aplicacion) => (
              <span
                key={aplicacion}
                className="text-xs px-3 py-1 rounded-full bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
              >
                {aplicacion}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => onViewPdf(producto.pdfUrl, t(`products.${producto.slug}.nombre`, { defaultValue: producto.nombre }))}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-600 hover:bg-primary-700 text-white px-4 py-2.5 text-sm font-body-semibold transition-colors"
            >
              <Icon name="fileText" className="w-4 h-4" />
              {t('home.carousel.view_pdf')}
            </button>
            <Link
              to="/contacto"
              state={{ producto: producto.nombre }}
              className="inline-flex items-center justify-center rounded-lg border border-primary-600 text-primary-700 dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 px-4 py-2.5 text-sm font-body-semibold transition-colors"
            >
              {t('home.carousel.consult')}
            </Link>
          </div>
        </div>
      </article>
    </MotionFadeIn>
  );
};

export default ProductoCard;