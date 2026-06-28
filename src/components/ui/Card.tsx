import Icon from './Icon';
import type { IconName } from './Icon';

interface CardProps {
  title: string;
  description: string;
  iconName: IconName;
  className?: string;
}

const Card: React.FC<CardProps> = ({ title, description, iconName, className = '' }) => {
  return (
    <article
      className={`rounded-2xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${className}`}
    >
      <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 flex items-center justify-center mb-4">
        <Icon name={iconName} className="w-6 h-6" />
      </div>
      <h3 className="font-heading text-h3 text-neutral-900 dark:text-neutral-100 mb-3">{title}</h3>
      <p className="font-body text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
        {description}
      </p>
    </article>
  );
};

export default Card;
