import React, { useEffect } from 'react';
import { X, Download } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface PdfModalProps {
  pdfUrl: string;
  title: string;
  onClose: () => void;
}

const PdfModal: React.FC<PdfModalProps> = ({ pdfUrl, title, onClose }) => {
  const { t } = useTranslation();

  // Prevent background scrolling when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-neutral-800 rounded-2xl w-full max-w-5xl h-[85vh] flex flex-col shadow-2xl overflow-hidden border border-neutral-200 dark:border-neutral-700 transition-all duration-300 transform scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/50">
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider">
              {t('home.carousel.view_pdf')}
            </span>
            <h3 className="font-heading text-lg text-neutral-900 dark:text-neutral-100 font-bold truncate max-w-md sm:max-w-xl">
              {title}
            </h3>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Download button for mobile compatibility or direct saving */}
            <a
              href={pdfUrl}
              download
              className="p-2 rounded-lg text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700/50 transition-colors flex items-center gap-1.5 text-sm"
              title="Descargar / Download"
            >
              <Download className="w-5 h-5" />
            </a>
            
            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700/50 transition-colors"
              aria-label="Cerrar / Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PDF Frame */}
        <div className="flex-1 bg-neutral-100 dark:bg-neutral-900 relative">
          <iframe 
            src={`${pdfUrl}#toolbar=0`} 
            className="w-full h-full border-none"
            title={title}
          />
          {/* Fallback info for browsers that don't support inline PDFs */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 hover:opacity-100 bg-black/5 transition-opacity duration-200">
            <span className="bg-white/90 dark:bg-neutral-800/90 px-4 py-2 rounded-lg text-xs font-body shadow text-neutral-500">
              Usa el botón de descarga si el visor no se carga.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PdfModal;
