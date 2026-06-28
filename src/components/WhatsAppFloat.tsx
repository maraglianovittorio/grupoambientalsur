import { useState } from 'react';
import Icon from '@/components/ui/Icon';
import { contact, whatsappMessages } from '@/config/contact';

const WhatsAppFloat: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  const whatsappNumber = contact.whatsappNumber;
  const defaultMessage = whatsappMessages.default;

  const handleWhatsAppClick = () => {
    try {
      const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultMessage)}`;
      const newWindow = window.open(url, '_blank');
      
      if (!newWindow) {
        window.location.href = url;
      }
      
    } catch {
      window.location.href = `https://wa.me/${whatsappNumber}`;
    }
  };

  const handleCloseClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div 
      className="fixed bottom-6 right-6 z-[9999]"
      style={{ zIndex: 9999 }}
    >
      {/* Contenedor principal */}
      <div className="relative">
        {/* Botón principal de WhatsApp */}
        <button
          onClick={handleWhatsAppClick}
          type="button"
          className="
            bg-primary-600 hover:bg-primary-700 active:bg-primary-800
            text-white p-4 rounded-full 
            shadow-lg hover:shadow-xl 
            transition-all duration-300 
            transform hover:scale-110 active:scale-95
            cursor-pointer
            border-none outline-none
            flex items-center justify-center
          "
          style={{ 
            width: '64px', 
            height: '64px',
            position: 'relative',
            zIndex: 10000
          }}
          aria-label="Contactar por WhatsApp"
          title="Contactar por WhatsApp"
        >
          <Icon
            name="messageCircle"
            className="w-8 h-8"
            style={{ pointerEvents: 'none' }}
          />
        </button>

        {/* Botón de cerrar - posicionado mejor */}
        <button
          onClick={handleCloseClick}
          type="button"
          className="
            absolute -top-2 -left-2 
            bg-red-500 hover:bg-red-600 active:bg-red-700
            text-white w-6 h-6 rounded-full 
            flex items-center justify-center text-xs 
            transition-colors duration-200
            cursor-pointer border-none outline-none
          "
          style={{ zIndex: 10001 }}
          aria-label="Cerrar WhatsApp"
          title="Cerrar"
        >
          ×
        </button>

        {/* Animación de pulso simplificada */}
        <div 
          className="absolute inset-0 bg-primary-400 rounded-full animate-ping opacity-30 pointer-events-none"
          style={{ zIndex: 9999 }}
        ></div>
      </div>
    </div>
  );
};

export default WhatsAppFloat;
