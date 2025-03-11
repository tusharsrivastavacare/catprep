
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import ActionButton from './ActionButton';

interface PDFViewerProps {
  pdfUrl: string;
  onClose: () => void;
  title?: string;
}

const PDFViewer: React.FC<PDFViewerProps> = ({ pdfUrl, onClose, title }) => {
  const [isLoading, setIsLoading] = useState(true);

  // Extract the file ID from Google Drive URL
  const getGoogleDriveEmbedUrl = (url: string) => {
    // Handle Google Docs links
    if (url.includes('docs.google.com/document')) {
      return url.replace('/edit', '/preview');
    }
    
    // Handle Google Sheets links
    if (url.includes('docs.google.com/spreadsheets')) {
      return url.replace('/edit', '/preview');
    }
    
    // Handle regular Drive links
    const match = url.match(/\/file\/d\/(.+?)\/view/);
    if (match && match[1]) {
      return `https://drive.google.com/file/d/${match[1]}/preview`;
    }
    
    return url;
  };

  const embedUrl = getGoogleDriveEmbedUrl(pdfUrl);
  
  const openInNewTab = () => {
    window.open(pdfUrl, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black bg-opacity-80 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: 'spring', damping: 20 }}
        className="relative bg-white dark:bg-gray-900 rounded-lg shadow-xl w-full max-w-6xl h-[85vh] flex flex-col"
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white truncate mr-2">
            {title || 'PDF Document'}
          </h3>
          <div className="flex items-center gap-2">
            <ActionButton
              variant="secondary"
              size="small"
              onClick={openInNewTab}
              showArrow={false}
            >
              <div className="flex items-center gap-2">
                <ExternalLink size={16} />
                <span className="hidden sm:inline">Open in New Tab</span>
              </div>
            </ActionButton>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
            </button>
          </div>
        </div>
        
        <div className="relative flex-1 w-full bg-gray-100 dark:bg-gray-800">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cat-blue"></div>
            </div>
          )}
          <iframe 
            src={embedUrl}
            className="w-full h-full"
            frameBorder="0"
            allowFullScreen
            onLoad={() => setIsLoading(false)}
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PDFViewer;
