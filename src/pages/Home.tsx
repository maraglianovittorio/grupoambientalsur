import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Card from '@/components/ui/Card';
import Icon from '@/components/ui/Icon';
import MotionFadeIn from '@/components/ui/MotionFadeIn';
import SEO from '@/components/SEO';
import SectionContainer from '@/components/sections/SectionContainer';
import { productos } from '@/data/productos';
import { useTranslation } from 'react-i18next';

const camposDeAccionKeys = [
  'fields.petrochemical',
  'fields.gas_stations',
  'fields.mechanic_shops',
  'fields.drilling_rigs',
  'fields.marinas',
  'fields.industrial_plants',
  'fields.municipal_apps',
];

// Removed global array in favor of translated keys

const Home: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="dark:bg-neutral-900 transition-colors duration-200">
      <SEO
        title={t('navbar.home')}
        description={t('home.hero.subtitle')}
        path="/"
      />
 
      {/* Hero + Productos carousel */}
      <section className="bg-gradient-to-br from-primary-800 via-primary-700 to-secondary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-6 text-center">
          <h1 className="font-display text-hero text-white mb-6 tracking-tight">
            {t('home.hero.title_1')}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-200 to-accent-200">
              {t('home.hero.title_2')}
            </span>
          </h1>
          <p className="font-body text-base md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            {t('home.hero.subtitle')}
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <ProductCarousel />
        </div>
      </section>

      {/* Nosotros */}
      <SectionContainer className="py-20 bg-neutral-50 dark:bg-neutral-800">
        <MotionFadeIn>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-h1 text-neutral-900 dark:text-neutral-100 mb-6">
              {t('home.about.title')}
            </h2>
            <p className="font-body text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {t('home.about.description')}
            </p>
          </div>
        </MotionFadeIn>
      </SectionContainer>
 
      {/* Nuestra empresa */}
      <SectionContainer className="py-20 bg-white dark:bg-neutral-900">
        <MotionFadeIn>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-h1 text-neutral-900 dark:text-neutral-100 mb-6">
              {t('home.company.title')}
            </h2>
            <p className="font-body text-base text-neutral-600 dark:text-neutral-300 leading-relaxed mb-10">
              {t('home.company.description')}
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <Card
                iconName="flaskConical"
                title={t('home.company.features.1.title')}
                description={t('home.company.features.1.description')}
              />
              <Card
                iconName="zap"
                title={t('home.company.features.2.title')}
                description={t('home.company.features.2.description')}
              />
              <Card
                iconName="shieldCheck"
                title={t('home.company.features.3.title')}
                description={t('home.company.features.3.description')}
              />
            </div>
          </div>
        </MotionFadeIn>
      </SectionContainer>

           {/* Campo de acción */}
      <SectionContainer className="py-20 bg-neutral-50 dark:bg-neutral-800">
        <MotionFadeIn>
          <div className="text-center mb-12">
            <h2 className="font-heading text-h1 text-neutral-900 dark:text-neutral-100 mb-4">
              {t('home.action_field.title')}
            </h2>
            <p className="font-body text-base text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
              {t('home.action_field.description')}
            </p>
          </div>
        </MotionFadeIn>
 
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-5">
          {camposDeAccionKeys.map((key, index) => (
            <MotionFadeIn key={key} delay={index * 0.05}>
              <span className="px-5 py-2.5 rounded-full bg-white dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 font-body-semibold text-sm text-neutral-700 dark:text-neutral-200">
                {t(key)}
              </span>
            </MotionFadeIn>
          ))}
        </div>
      </SectionContainer>
 
      {/* CTA */}
      <SectionContainer className="py-16 bg-primary-700 dark:bg-primary-800">
        <div className="text-center">
          <h2 className="font-heading text-h1 text-white mb-4">{t('home.cta.title')}</h2>
          <p className="font-body text-base md:text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            {t('home.cta.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contacto"
              className="inline-flex items-center justify-center rounded-lg bg-white text-primary-700 hover:bg-neutral-100 px-6 py-3 text-lg font-body-semibold transition-colors"
            >
              {t('home.cta.button')}
            </Link>
          </div>
        </div>
      </SectionContainer>
    </div>
  );
};

import PdfModal from '@/components/ui/PdfModal';

const ProductCarousel: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [current, setCurrent] = useState(0);
  const [activePdf, setActivePdf] = useState<{ url: string; title: string } | null>(null);
  const total = productos.length;

  const goTo = useCallback((index: number) => {
    setCurrent((index + total) % total);
  }, [total]);

  const goNext = useCallback(() => goTo(current + 1), [current, goTo]);
  const goPrev = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    const timer = setInterval(goNext, 10000);
    return () => clearInterval(timer);
  }, [goNext]);

  const getLangImage = (path: string, lang: string) => {
    return path.replace('.svg', `-${lang}.svg`);
  };

  return (
    <div>
      <div className="flex items-center gap-3">
        <button
          onClick={goPrev}
          className="flex-shrink-0 bg-white/90 dark:bg-neutral-700/90 backdrop-blur-sm border border-neutral-200 dark:border-neutral-600 text-neutral-700 dark:text-neutral-200 w-10 h-10 flex items-center justify-center rounded-full shadow-md hover:bg-white dark:hover:bg-neutral-700"
          aria-label="Producto anterior"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex-1 overflow-hidden rounded-2xl">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {productos.map((p) => (
              <div key={p.id} className="w-full flex-shrink-0">
                <div className="grid md:grid-cols-2 gap-8 items-stretch bg-white/95 dark:bg-neutral-800/95 backdrop-blur-sm rounded-2xl p-6 md:p-8 h-[400px] md:h-[420px]">
                  <div className="flex items-center justify-center">
                    <img
                      src={getLangImage(p.imagen, i18n.language)}
                      alt={p.nombre}
                      className="w-full max-w-sm mx-auto"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="flex flex-col justify-center space-y-4">
                    <p className="text-xs font-body-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                      {p.marca}
                    </p>
                    <h3 className="font-heading text-h2 text-neutral-900 dark:text-neutral-100">
                      {t(`products.${p.slug}.nombre`, { defaultValue: p.nombre })}
                    </h3>
                    <p className="font-body text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                      {t(`products.${p.slug}.descripcionCorta`, { defaultValue: p.descripcionCorta })}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {(t(`products.${p.slug}.aplicaciones`, { returnObjects: true }) as string[] || p.aplicaciones).map((app) => (
                        <span
                          key={app}
                          className="text-xs px-3 py-1 rounded-full bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <button
                        onClick={() => setActivePdf({ url: p.pdfUrl, title: t(`products.${p.slug}.nombre`, { defaultValue: p.nombre }) })}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 text-sm font-body-semibold transition-colors"
                      >
                        <Icon name="fileText" className="w-4 h-4" />
                        {t('home.carousel.view_pdf')}
                      </button>
                      <Link
                        to="/contacto"
                        state={{ producto: p.nombre }}
                        className="inline-flex items-center justify-center rounded-lg border border-primary-600 text-primary-700 dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 px-5 py-2.5 text-sm font-body-semibold transition-colors"
                      >
                        {t('home.carousel.consult')}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={goNext}
          className="flex-shrink-0 bg-white/90 dark:bg-neutral-700/90 backdrop-blur-sm border border-neutral-200 dark:border-neutral-600 text-neutral-700 dark:text-neutral-200 w-10 h-10 flex items-center justify-center rounded-full shadow-md hover:bg-white dark:hover:bg-neutral-700"
          aria-label="Producto siguiente"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Indicator */}
      <div className="flex items-center justify-center gap-4 mt-6">
        <div className="flex gap-2">
          {productos.map((_, index) => (
            <button
              key={productos[index].id}
              onClick={() => goTo(index)}
              className={`transition-all duration-300 rounded-full ${
                index === current
                  ? 'w-8 h-3 bg-white'
                  : 'w-3 h-3 bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Producto ${index + 1}`}
            />
          ))}
        </div>
        <span className="font-body text-sm text-white/70">
          {current + 1} / {total}
        </span>
      </div>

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

export default Home;