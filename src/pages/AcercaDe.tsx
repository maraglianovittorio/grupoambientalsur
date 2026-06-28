import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';
import SectionHero from '@/components/sections/SectionHero';
import SectionContainer from '@/components/sections/SectionContainer';
import MotionFadeIn from '@/components/ui/MotionFadeIn';
import Icon from '@/components/ui/Icon';
import { empresaInfo } from '@/data/empresa';
import { useTranslation } from 'react-i18next';

const AcercaDe: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div className="pt-20 bg-white dark:bg-neutral-900">
      <SEO
        title={t('about_page.title')}
        description={t('about_page.description')}
        path="/acerca-de"
      />

      <SectionHero
        title={t('about_page.title')}
        subtitle={t('about_page.subtitle')}
      />

      {/* Año de inicio */}
      <SectionContainer className="py-16">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <MotionFadeIn>
            <div>
              <p className="text-primary-600 dark:text-primary-400 font-display text-h1 mb-4">
                {empresaInfo.historia.foundedYear}
              </p>
              <h2 className="font-heading text-h2 text-neutral-900 dark:text-neutral-100 mb-6">
                {t('about_page.start')}
              </h2>
              <div className="space-y-4 text-neutral-600 dark:text-neutral-300 leading-relaxed font-body">
                {(t('about_page.history_body', { returnObjects: true }) as string[] || empresaInfo.historia.body).map((parrafo) => (
                  <p key={parrafo}>{parrafo}</p>
                ))}
              </div>
            </div>
          </MotionFadeIn>
 
          <MotionFadeIn delay={0.1}>
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 flex items-center justify-center">
                  <Icon name="globe" className="w-5 h-5" />
                </div>
                <h3 className="font-heading text-h3 text-neutral-900 dark:text-neutral-100">
                  {t('about_page.coverage')}
                </h3>
              </div>
              <p className="font-body text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {t('about_page.coverage_desc')}
              </p>
            </div>
          </MotionFadeIn>
        </div>
      </SectionContainer>

      {/* Carta de exclusividad */}
      <SectionContainer className="py-16 bg-neutral-50 dark:bg-neutral-800">
        <MotionFadeIn>
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 flex items-center justify-center mx-auto mb-6">
              <Icon name="badgeCheck" className="w-8 h-8" />
            </div>
            <h2 className="font-heading text-h2 text-neutral-900 dark:text-neutral-100 mb-4">
              {t('about_page.certified')}
            </h2>
            <p className="font-body text-base text-neutral-600 dark:text-neutral-300 leading-relaxed mb-8">
              {t('about_page.certified_desc')}
            </p>
            <p className="font-body text-sm text-neutral-500 dark:text-neutral-400">
              {t('about_page.certified_note')}
            </p>
          </div>
        </MotionFadeIn>
      </SectionContainer>

      {/* CTA */}
      <SectionContainer className="py-16">
        <MotionFadeIn>
          <div className="text-center">
            <h2 className="font-heading text-h2 text-neutral-900 dark:text-neutral-100 mb-4">
              {t('about_page.need_advice')}
            </h2>
            <p className="font-body text-base text-neutral-600 dark:text-neutral-300 mb-8 max-w-2xl mx-auto">
              {t('about_page.need_advice_desc')}
            </p>
            <Link
              to="/contacto"
              className="inline-flex items-center justify-center rounded-lg bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 text-sm font-body-semibold transition-colors"
            >
              {t('navbar.contact')}
            </Link>
          </div>
        </MotionFadeIn>
      </SectionContainer>
    </div>
  );
};

export default AcercaDe;