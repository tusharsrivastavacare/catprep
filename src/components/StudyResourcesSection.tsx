
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, BookOpen, FileText, ExternalLink, BookText } from 'lucide-react';
import { StudyResource, studyResources, bookResources } from '../data/courseData';
import PDFViewer from './PDFViewer';

const StudyResourcesSection: React.FC = () => {
  const [selectedResource, setSelectedResource] = useState<StudyResource | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleResourceClick = (resource: StudyResource) => {
    setSelectedResource(resource);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold mb-6 text-center">More things to help you study</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {studyResources.map((resource) => (
          <div key={resource.id} className="flex flex-col">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleResourceClick(resource)}
              className="glass p-6 rounded-lg text-center h-full flex flex-col items-center justify-center transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-2">
                {resource.type === 'doc' ? (
                  <FileText className="text-cat-blue" size={24} />
                ) : (
                  <BookOpen className="text-cat-blue" size={24} />
                )}
                <span className="font-semibold">{resource.title}</span>
              </div>
              {resource.description && (
                <p className="text-xs text-cat-lighter mt-2">{resource.description}</p>
              )}
            </motion.button>
          </div>
        ))}
        
        {/* Books dropdown menu */}
        <div className="flex flex-col">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={toggleDropdown}
            className="glass p-6 rounded-lg text-center h-full flex flex-col items-center justify-center transition-all duration-300 relative"
          >
            <div className="flex items-center gap-3">
              <BookText className="text-cat-blue" size={24} />
              <span className="font-semibold">Books</span>
              <ChevronDown
                className={`transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`}
                size={18}
              />
            </div>
          </motion.button>
          
          <AnimatePresence>
            {isDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="glass mt-2 rounded-lg overflow-hidden shadow-lg z-10 absolute md:relative"
                style={{ width: '100%', maxHeight: '70vh', overflowY: 'auto' }}
              >
                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                  {bookResources.map((book) => (
                    <button
                      key={book.id}
                      onClick={() => {
                        handleResourceClick(book);
                        setIsDropdownOpen(false);
                      }}
                      className="w-full text-left p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center gap-3"
                    >
                      <BookText size={18} className="text-cat-lighter" />
                      <span className="line-clamp-2">{book.title}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* PDF Viewer */}
      <AnimatePresence>
        {selectedResource && (
          <PDFViewer
            pdfUrl={selectedResource.link}
            onClose={() => setSelectedResource(null)}
            title={selectedResource.title}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default StudyResourcesSection;
