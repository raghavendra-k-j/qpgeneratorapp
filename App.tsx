
import React, { useState, useCallback } from 'react';
import { InputPanel } from './components/InputPanel';
import { OutputPanel } from './components/OutputPanel';
import { generateQuestionPaper } from './services/geminiService';
import type { GenerationParams } from './types';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [generatedContent, setGeneratedContent] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async (params: GenerationParams) => {
    setIsLoading(true);
    setError(null);
    setGeneratedContent('');
    try {
      const content = await generateQuestionPaper(params);
      setGeneratedContent(content);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError('An unexpected error occurred.');
      }
      setGeneratedContent(''); // Clear any previous content on error
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="flex h-screen bg-neutral-25">
      {/* Sidebar */}
      <div className="w-[400px] flex-shrink-0 border-r border-neutral-200 bg-white">
        <InputPanel onGenerate={handleGenerate} isLoading={isLoading} />
      </div>
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <OutputPanel content={generatedContent} isLoading={isLoading} error={error} />
      </div>
    </div>
  );
};

export default App;
