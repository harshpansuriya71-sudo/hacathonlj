import React, { useEffect } from 'react';
import type { Document } from '../types';
import { DownloadIcon, CloseIcon } from './icons';

interface DocumentViewModalProps {
  document: Document;
  onClose: () => void;
}

const DocumentViewModal: React.FC<DocumentViewModalProps> = ({ document, onClose }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  const handleDownload = () => {
    const blob = new Blob([document.content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    // FIX: Explicitly use window.document to avoid conflict with the 'document' prop.
    const a = window.document.createElement('a');
    a.href = url;
    a.download = document.title;
    // FIX: Explicitly use window.document to avoid conflict with the 'document' prop.
    window.document.body.appendChild(a);
    a.click();
    // FIX: Explicitly use window.document to avoid conflict with the 'document' prop.
    window.document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 transition-opacity duration-300"
      onClick={onClose}
    >
      <div 
        className="bg-gray-800 text-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col transform transition-transform duration-300 scale-95"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="p-6 border-b border-gray-700 flex justify-between items-center">
          <h2 className="text-2xl font-bold">{document.title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <CloseIcon className="h-6 w-6" />
          </button>
        </header>
        
        <div className="flex-1 p-8 grid grid-cols-3 gap-8 overflow-y-auto">
          {/* Left Column (Details) */}
          <aside className="col-span-1 border-r border-gray-700 pr-8">
            <h3 className="text-lg font-semibold text-gray-300 mb-4">Metadata</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-semibold text-gray-400">Author</p>
                <p>{document.author}</p>
              </div>
              <div>
                <p className="font-semibold text-gray-400">Category</p>
                <p>{document.category}</p>
              </div>
              <div>
                <p className="font-semibold text-gray-400">Upload Date</p>
                <p>{document.uploadDate}</p>
              </div>
            </div>
            <button
              onClick={handleDownload}
              className="mt-8 w-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
            >
              <DownloadIcon className="h-5 w-5 mr-2" />
              Download Original
            </button>
          </aside>

          {/* Right Column (Content) */}
          <main className="col-span-2">
            <h3 className="text-lg font-semibold text-gray-300 mb-4">AI-Generated Summary</h3>
            <div className="prose prose-invert prose-sm max-w-none bg-gray-900/50 p-4 rounded-lg h-full">
              <p className="text-gray-300 whitespace-pre-wrap">{document.summary}</p>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default DocumentViewModal;
