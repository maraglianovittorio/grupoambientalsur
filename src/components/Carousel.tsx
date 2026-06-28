import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CarouselItem {
  id: number;
  image: string;
  title: string;
  description: string;
  alt: string;
}

interface CarouselProps {
  items: CarouselItem[];
  autoPlay?: boolean;
  interval?: number;
  showDots?: boolean;
  showArrows?: boolean;
  className?: string;
}

const Carousel: React.FC<CarouselProps> = ({
  items,
  autoPlay = true,
  interval = 5000,
  showDots = true,
  showArrows = true,
  className = ""
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!autoPlay) return;

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === items.length - 1 ? 0 : prevIndex + 1
      );
    }, interval);

    return () => clearInterval(timer);
  }, [autoPlay, interval, items.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? items.length - 1 : currentIndex - 1);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === items.length - 1 ? 0 : currentIndex + 1);
  };

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Slides */}
      <div 
        className="flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {items.map((item) => (
          <div key={item.id} className="w-full flex-shrink-0 relative">
            <div className="relative overflow-hidden h-full">
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-[10s] ease-out"
                loading="lazy"
              />
              {/* Premium gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20"></div>
              
              {/* Professional content overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 lg:p-16 text-white">
                <div className="max-w-4xl">
                  <h3 className="font-heading text-2xl md:text-4xl lg:text-5xl mb-4 md:mb-6 leading-tight">
                    {item.title}
                  </h3>
                  <p className="font-body text-base md:text-lg lg:text-xl text-gray-200 leading-relaxed max-w-3xl">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Premium Navigation Arrows */}
      {showArrows && items.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white p-4 rounded-full transition-all duration-300 group hover:scale-110 shadow-luxury"
            aria-label="Slide anterior"
          >
            <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" strokeWidth={2.5} />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white p-4 rounded-full transition-all duration-300 group hover:scale-110 shadow-luxury"
            aria-label="Slide siguiente"
          >
            <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" strokeWidth={2.5} />
          </button>
        </>
      )}

      {/* Elegant dots indicator */}
      {showDots && items.length > 1 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3">
          {items.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 ${
                index === currentIndex 
                  ? 'w-12 h-3 bg-white rounded-full shadow-lg' 
                  : 'w-3 h-3 bg-white/50 hover:bg-white/75 rounded-full hover:scale-125'
              }`}
              aria-label={`Ir al slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Professional slide counter */}
      <div className="absolute top-8 right-8 bg-black/20 backdrop-blur-md border border-white/20 text-white text-sm font-body-medium px-4 py-2 rounded-full">
        {currentIndex + 1} / {items.length}
      </div>
    </div>
  );
};

export default Carousel;
