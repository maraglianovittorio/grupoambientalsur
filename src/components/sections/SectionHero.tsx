interface SectionHeroProps {
  title: string;
  subtitle: string;
  className?: string;
}

const SectionHero: React.FC<SectionHeroProps> = ({ title, subtitle, className = '' }) => {
  return (
    <section
      className={`bg-gradient-to-r from-primary-700 to-secondary-700 py-20 text-white ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-display text-display mb-6">{title}</h1>
        <p className="font-body text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
};

export default SectionHero;
