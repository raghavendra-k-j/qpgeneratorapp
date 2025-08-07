
import React from 'react';
import Spinner from './Spinner';
import { PrintIcon, SparklesIcon } from './Icons';

interface OutputPanelProps {
  content: string;
  isLoading: boolean;
  error: string | null;
}

export const OutputPanel: React.FC<OutputPanelProps> = ({ content, isLoading, error }) => {
  const handlePrint = () => {
    window.print();
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full">
          <Spinner />
          <div className="mt-6 text-center">
            <h3 className="text-lg font-semibold text-neutral-900 mb-2">Generating your question paper</h3>
            <p className="text-sm text-neutral-600 max-w-md">Our AI is analyzing your content and creating a customized question paper. This usually takes a few moments.</p>
          </div>
        </div>
      );
    }
    
    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-full p-8">
          <div className="w-16 h-16 rounded-full bg-error-50 flex items-center justify-center mb-6">
            <svg className="w-8 h-8 text-error-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-neutral-900 mb-2">Something went wrong</h3>
          <p className="text-sm text-neutral-600 text-center max-w-md mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-error-600 text-white text-sm font-medium rounded-lg hover:bg-error-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      );
    }
    
    if (content) {
      return (
        <div className="h-full">
          {/* Header with Print Button */}
          <div className="flex items-center justify-between p-6 border-b border-neutral-100 bg-white print:hidden">
            <div>
              <h2 className="text-lg font-semibold text-neutral-900">Generated Question Paper</h2>
              <p className="text-sm text-neutral-600">Ready for review and printing</p>
            </div>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition-colors shadow-sm"
            >
              <PrintIcon className="w-4 h-4" />
              Print
            </button>
          </div>
          
          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            <div 
              id="print-area"
              className="max-w-4xl mx-auto p-8 md:p-12 bg-white min-h-full print:p-0 print:max-w-none print:mx-0"
            >
              <div 
                className="prose prose-lg max-w-none 
                  prose-headings:text-neutral-900 prose-headings:font-semibold
                  prose-h1:text-3xl prose-h1:mb-6 prose-h1:border-b prose-h1:border-neutral-200 prose-h1:pb-4
                  prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4 prose-h2:border-b prose-h2:border-neutral-100 prose-h2:pb-2
                  prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-3
                  prose-p:text-neutral-700 prose-p:leading-relaxed
                  prose-ol:text-neutral-700 prose-ul:text-neutral-700
                  prose-li:my-1 prose-li:text-neutral-700
                  prose-strong:text-neutral-900 prose-strong:font-semibold
                  prose-code:text-neutral-800 prose-code:bg-neutral-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded
                  prose-pre:bg-neutral-50 prose-pre:border prose-pre:border-neutral-200
                  prose-blockquote:border-neutral-300 prose-blockquote:text-neutral-700
                  prose-table:text-sm prose-thead:bg-neutral-50 prose-th:border prose-th:border-neutral-200 prose-td:border prose-td:border-neutral-200"
                dangerouslySetInnerHTML={{ __html: content }}
              />
            </div>
          </div>
        </div>
      );
    }
    
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <div className="w-20 h-20 rounded-full bg-primary-50 flex items-center justify-center mb-6">
          <SparklesIcon className="w-10 h-10 text-primary-500" />
        </div>
        <h2 className="text-2xl font-semibold text-neutral-900 mb-3">Ready to generate</h2>
        <p className="text-neutral-600 max-w-md mb-8">
          Provide your source content and select a question paper pattern to get started. 
          Our AI will create a customized question paper based on your requirements.
        </p>
        <div className="bg-neutral-50 rounded-lg p-4 max-w-sm">
          <h3 className="text-sm font-semibold text-neutral-900 mb-2">Quick Tips</h3>
          <ul className="text-xs text-neutral-600 space-y-1 text-left">
            <li>• Paste content directly or upload files</li>
            <li>• Choose from standard exam patterns</li>
            <li>• Customize with your own format</li>
            <li>• Generate and print when ready</li>
          </ul>
        </div>
      </div>
    );
  };

  return (
    <div className="h-full bg-neutral-25 flex flex-col">
      {renderContent()}
    </div>
  );
};
