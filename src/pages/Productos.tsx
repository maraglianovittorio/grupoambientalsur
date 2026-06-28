import { useMemo, useState } from 'react';
import SectionHero from '@/components/sections/SectionHero';
import SectionContainer from '@/components/sections/SectionContainer';
import ProductoCard from '@/components/ui/ProductoCard';
import MotionFadeIn from '@/components/ui/MotionFadeIn';
import SEO from '@/components/SEO';
import Button from '@/components/ui/Button';
import { useTranslation } from 'react-i18next';
import PdfModal from '@/components/ui/PdfModal';
import { productos, type ProductoCategoria } from '@/data/productos';

type Filter = 'todos' | ProductoCategoria;

const filterLabels: Record<Filter, string> = {
  todos: 'products_page.filters.todos',
  absorbente: 'products_page.filters.absorbente',
  desengrasante: 'products_page.filters.desengrasante',
  limpiador: 'products_page.filters.limpiador',
  removedor: 'products_page.filters.removedor',
};

const Productos: React.FC = () => {
  const [filter, setFilter] = useState<Filter>('todos');
  const [activePdf, setActivePdf] = useState<{ url: string; title: string } | null>(null);
  const { t } = useTranslation();

  const visible = useMemo(() => {
    return filter === 'todos' ? productos : productos.filter((p) => p.categoria === filter);
  }, [filter]);

  const filters = Object.keys(filterLabels) as Filter[];

  return (
    <div className="pt-20 bg-neutral-50 dark:bg-neutral-900 min-h-screen">
      <SEO
        title={t('products_page.title')}
        description={t('products_page.description')}
        path="/productos"
      />

      <SectionHero
        title={t('products_page.title')}
        subtitle={t('products_page.subtitle')}
      />

      <SectionContainer className="py-16">
        <MotionFadeIn className="mb-8">
          <div className="flex flex-wrap gap-3">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`px-4 py-2 rounded-full text-sm font-body-semibold transition-colors ${
                  filter === item
                    ? 'bg-primary-600 text-white'
                    : 'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700 hover:bg-primary-50 dark:hover:bg-neutral-700'
                }`}
              >
                {t(filterLabels[item])}
              </button>
            ))}
          </div>
        </MotionFadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {visible.map((producto, index) => (
            <ProductoCard 
              key={producto.id} 
              producto={producto} 
              index={index} 
              onViewPdf={(url, title) => setActivePdf({ url, title })}
            />
          ))}
        </div>

        {visible.length === 0 && (
          <div className="text-center py-16">
            <p className="font-body text-neutral-600 dark:text-neutral-300 mb-4">
              {t('products_page.no_products')}
            </p>
            <Button as="button" onClick={() => setFilter('todos')} variant="outline">
              {t('products_page.view_all')}
            </Button>
          </div>
        )}
      </SectionContainer>

      {activePdf && (
        <PdfModal 
          pdfUrl={activePdf.url} 
          title={activePdf.title} 
          onClose={() => setActivePdf(null)} 
        />
      )}
    </div>
  );
};

export default Productos;