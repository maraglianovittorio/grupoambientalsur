import Button from '@/components/ui/Button';
import SEO from '@/components/SEO';
import { useTranslation } from 'react-i18next';

const NotFound: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div className="pt-24 min-h-[70vh] bg-neutral-50 dark:bg-neutral-900 flex items-center">
      <SEO
        title={t('not_found.title')}
        description={t('not_found.description')}
        path="/404"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
        <p className="font-display text-6xl md:text-8xl text-primary-600 mb-4">404</p>
        <h1 className="font-heading text-h1 text-neutral-900 dark:text-neutral-100 mb-4">
          {t('not_found.h1')}
        </h1>
        <p className="font-body text-neutral-600 dark:text-neutral-300 max-w-2xl mx-auto mb-8">
          {t('not_found.p')}
        </p>
        <Button as="link" to="/" variant="primary" size="lg">
          {t('not_found.btn')}
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
