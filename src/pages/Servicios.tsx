import { Link } from 'react-router-dom';
import SectionHero from '@/components/sections/SectionHero';
import SectionContainer from '@/components/sections/SectionContainer';
import MotionFadeIn from '@/components/ui/MotionFadeIn';
import Icon from '@/components/ui/Icon';
import SEO from '@/components/SEO';
import { servicios } from '@/data/servicios';
import Button from '@/components/ui/Button';
import { useTranslation } from 'react-i18next';

const Servicios: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div className="pt-20 bg-white dark:bg-neutral-900">
      <SEO
        title={t('services_page.title')}
        description={t('services_page.description')}
        path="/servicios"
      />

      <SectionHero
        title={t('services_page.title')}
        subtitle={t('services_page.subtitle')}
      />

      <SectionContainer className="py-16">
        <div className="space-y-12">
          {servicios.map((servicio, index) => {
            const titulo = t(`services_page.items.${servicio.slug}.titulo`, { defaultValue: servicio.titulo });
            const descripcion = t(`services_page.items.${servicio.slug}.descripcion`, { defaultValue: servicio.descripcion });
            const caracteristicas = t(`services_page.items.${servicio.slug}.caracteristicas`, { returnObjects: true }) as string[] || servicio.caracteristicas;
 
            return (
              <MotionFadeIn key={servicio.id} delay={index * 0.1}>
                <div className="rounded-2xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 flex items-center justify-center flex-shrink-0">
                      <Icon name={servicio.iconName as 'fileText' | 'microscope'} className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="font-heading text-h2 text-neutral-900 dark:text-neutral-100 mb-2">
                        {titulo}
                      </h2>
                      <p className="font-body text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                        {descripcion}
                      </p>
                    </div>
                  </div>
 
                  <ul className="space-y-3 mb-6 ml-16">
                    {caracteristicas.map((caracteristica) => (
                      <li
                        key={caracteristica}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200"
                      >
                        <Icon name="circleCheck" className="w-4 h-4 text-primary-600 dark:text-primary-400 flex-shrink-0" />
                        <span className="font-body text-sm">{caracteristica}</span>
                      </li>
                    ))}
                  </ul>
 
                  <div className="ml-16">
                    <Link
                      to="/contacto"
                      state={{ servicio: servicio.titulo }}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 text-sm font-body-semibold transition-colors"
                    >
                      {t('services_page.request')}
                    </Link>
                  </div>
                </div>
              </MotionFadeIn>
            );
          })}
        </div>
      </SectionContainer>

      <SectionContainer className="py-16 bg-neutral-50 dark:bg-neutral-800">
        <MotionFadeIn>
          <div className="text-center">
            <h2 className="font-heading text-h2 text-neutral-900 dark:text-neutral-100 mb-4">
              {t('services_page.unsure')}
            </h2>
            <p className="font-body text-base text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto mb-8">
              {t('services_page.unsure_desc')}
            </p>
            <Button as="link" to="/contacto" variant="primary" size="lg">
              {t('services_page.contact')}
            </Button>
          </div>
        </MotionFadeIn>
      </SectionContainer>
    </div>
  );
};

export default Servicios;