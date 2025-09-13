
import React, { useState, useMemo, useRef, useCallback, useEffect } from 'react';
import { Document, Category } from '../types';
import { summarizeDocument } from '../services/geminiService';
import DocumentViewModal from './DocumentViewModal';
import { LogoIcon, SearchIcon, UserIcon, UploadIcon } from './icons';

interface DashboardPageProps {
  onLogout: () => void;
}

const MOCK_DOCUMENTS: Document[] = [
    { id: 'doc1', title: 'Q3 Financial Report', category: Category.Finance, author: 'Alice Johnson', uploadDate: 'Sep 13, 2025', content: 'The third quarter showed a 15% increase in revenue...', summary: 'Positive revenue growth in Q3.' },
    { id: 'doc2', title: 'New Hire Onboarding Manual', category: Category.HR, author: 'Bob Williams', uploadDate: 'Sep 10, 2025', content: 'Welcome to the team! This manual outlines your first week...', summary: 'A guide for new employees.' },
    { id: 'doc3', title: 'Service Level Agreement', category: Category.Legal, author: 'Charlie Brown', uploadDate: 'Aug 28, 2025', content: 'This SLA defines the terms of service between...', summary: 'Defines service terms.' },
    { id: 'doc4', title: 'Project Phoenix Launch Plan', category: Category.Marketing, author: 'Diana Prince', uploadDate: 'Aug 15, 2025', content: 'The launch plan for Project Phoenix includes a multi-channel...', summary: 'Marketing strategy for a new project.' },
    { id: 'doc5', title: 'API Documentation v2.1', category: Category.Technical, author: 'Eve Adams', uploadDate: 'Jul 30, 2025', content: 'This document provides a comprehensive guide to version 2.1 of our API...', summary: 'Technical guide for API v2.1.' },
];

const categoryColors: { [key in Category]: string } = {
  [Category.Finance]: 'bg-blue-500 text-blue-100',
  [Category.HR]: 'bg-green-500 text-green-100',
  [Category.Legal]: 'bg-red-500 text-red-100',
  [Category.Marketing]: 'bg-purple-500 text-purple-100',
  [Category.Technical]: 'bg-yellow-500 text-yellow-100',
};

const DashboardPage: React.FC<DashboardPageProps> = ({ onLogout }) => {
  const [documents, setDocuments] = useState<Document[]>(MOCK_DOCUMENTS);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<{ categories: Category[], author: string, dateStart: string, dateEnd: string }>({
    categories: [],
    author: '',
    dateStart: '',
    dateEnd: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    try {
      const content = await file.text();
      const summary = await summarizeDocument(content);
      const newDocument: Document = {
        id: `doc-${Date.now()}`,
        title: file.name,
        category: Category.Technical, // Default category, could be improved with AI classification
        author: 'Current User', // Placeholder
        uploadDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        content,
        summary,
      };
      setDocuments(prev => [newDocument, ...prev]);
    } catch (error) {
      console.error("Error processing file:", error);
      alert("Failed to upload and summarize the document.");
    } finally {
      setIsLoading(false);
      if(fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFilterChange = (newFilters: Partial<typeof filters>) => {
      setFilters(prev => ({...prev, ...newFilters}));
  };
  
  const handleCategoryChange = (category: Category) => {
      const newCategories = filters.categories.includes(category)
          ? filters.categories.filter(c => c !== category)
          : [...filters.categories, category];
      handleFilterChange({ categories: newCategories });
  };
  
  const clearFilters = () => {
      setFilters({ categories: [], author: '', dateStart: '', dateEnd: '' });
      setSearchQuery('');
  }

  const filteredDocuments = useMemo(() => {
    return documents
      .filter(doc => {
        const lowerCaseQuery = searchQuery.toLowerCase();
        return (
          doc.title.toLowerCase().includes(lowerCaseQuery) ||
          doc.author.toLowerCase().includes(lowerCaseQuery) ||
          doc.summary.toLowerCase().includes(lowerCaseQuery)
        );
      })
      .filter(doc => {
          if (filters.categories.length > 0 && !filters.categories.includes(doc.category)) {
              return false;
          }
          if (filters.author && !doc.author.toLowerCase().includes(filters.author.toLowerCase())) {
              return false;
          }
          // Date filtering logic would go here
          return true;
      });
  }, [documents, searchQuery, filters]);

  return (
    <div className="flex h-screen bg-gray-900 text-gray-200">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 p-6 flex-shrink-0 flex flex-col justify-between">
        <div>
            <div className="flex items-center mb-10">
                <LogoIcon className="h-8 w-8 mr-3 text-blue-500" />
                <h1 className="text-xl font-bold text-white">DocuMind AI</h1>
            </div>

            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Filters</h2>
            
            <div className="space-y-4">
                <div>
                    <h3 className="text-gray-300 font-medium mb-2">Category</h3>
                    <div className="space-y-2">
                        {Object.values(Category).map(cat => (
                            <label key={cat} className="flex items-center space-x-2 cursor-pointer">
                                <input type="checkbox" className="form-checkbox h-4 w-4 bg-gray-700 border-gray-600 rounded text-blue-500 focus:ring-blue-500"
                                    checked={filters.categories.includes(cat)}
                                    onChange={() => handleCategoryChange(cat)} />
                                <span className="text-gray-300">{cat}</span>
                            </label>
                        ))}
                    </div>
                </div>
                <div>
                    <h3 className="text-gray-300 font-medium mb-2">Author</h3>
                    <input type="text" placeholder="Filter by author..." 
                    className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={filters.author}
                    onChange={e => handleFilterChange({ author: e.target.value })}/>
                </div>
                 <div>
                    <h3 className="text-gray-300 font-medium mb-2">Date Range</h3>
                    <div className="space-y-2">
                         <input type="date" className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" 
                         value={filters.dateStart}
                         onChange={e => handleFilterChange({ dateStart: e.target.value })}/>
                         <input type="date" className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                         value={filters.dateEnd}
                         onChange={e => handleFilterChange({ dateEnd: e.target.value })}/>
                    </div>
                </div>
            </div>
        </div>
        <button onClick={clearFilters} className="w-full bg-gray-700 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-md transition duration-300">Clear Filters</button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Top Nav */}
        <header className="bg-gray-800 border-b border-gray-700 px-8 py-4 flex justify-between items-center flex-shrink-0">
          <div className="relative w-full max-w-lg">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by meaning, not just keywords..."
              className="w-full bg-gray-700 border border-gray-600 rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center space-x-4">
             <button onClick={onLogout} className="text-sm text-gray-400 hover:text-white">Logout</button>
             <UserIcon className="h-8 w-8 text-gray-400 bg-gray-700 rounded-full p-1" />
          </div>
        </header>

        {/* Document List */}
        <div className="flex-1 overflow-y-auto p-8">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">All Documents</h2>
                <button 
                  onClick={triggerFileUpload}
                  disabled={isLoading}
                  className="flex items-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300 disabled:bg-blue-800 disabled:cursor-not-allowed">
                    <UploadIcon className="h-5 w-5 mr-2"/>
                    {isLoading ? 'Uploading...' : 'Upload Document'}
                </button>
                <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept=".txt,.md,.pdf" />
            </div>

            <div className="bg-gray-800 rounded-lg shadow-lg">
                <table className="w-full text-left">
                    <thead className="border-b border-gray-700">
                        <tr>
                            <th className="p-4 text-sm font-semibold text-gray-400 uppercase">Title</th>
                            <th className="p-4 text-sm font-semibold text-gray-400 uppercase">Category</th>
                            <th className="p-4 text-sm font-semibold text-gray-400 uppercase">Author</th>
                            <th className="p-4 text-sm font-semibold text-gray-400 uppercase">Upload Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredDocuments.map(doc => (
                             <tr key={doc.id} className="border-b border-gray-700 hover:bg-gray-700/50 cursor-pointer" onClick={() => setSelectedDocument(doc)}>
                                <td className="p-4 font-medium text-white">{doc.title}</td>
                                <td className="p-4">
                                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${categoryColors[doc.category]}`}>
                                        {doc.category}
                                    </span>
                                </td>
                                <td className="p-4 text-gray-300">{doc.author}</td>
                                <td className="p-4 text-gray-300">{doc.uploadDate}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {filteredDocuments.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                        <p>No documents found.</p>
                        <p className="text-sm">Try adjusting your search or filters.</p>
                    </div>
                )}
            </div>
        </div>
      </main>

      {selectedDocument && <DocumentViewModal document={selectedDocument} onClose={() => setSelectedDocument(null)} />}
    </div>
  );
};

export default DashboardPage;
