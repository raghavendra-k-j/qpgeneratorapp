
import React, { useState, useCallback } from 'react';
import { PredefinedPattern } from '../types';
import type { GenerationParams } from '../types';
import { UploadIcon, DocumentTextIcon } from './Icons';

interface InputPanelProps {
  onGenerate: (params: GenerationParams) => void;
  isLoading: boolean;
}

const StepHeader: React.FC<{ stepNumber: number; title: string; description?: string }> = ({ stepNumber, title, description }) => (
  <div className="mb-6">
    <div className="flex items-center gap-3 mb-2">
      <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold">
        {stepNumber}
      </div>
      <h2 className="text-sm font-semibold text-neutral-900">{title}</h2>
    </div>
    {description && (
      <p className="text-xs text-neutral-600 ml-9">{description}</p>
    )}
  </div>
);

const RadioOption: React.FC<{ 
  id: string; 
  name: string; 
  value: string; 
  checked: boolean; 
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; 
  label: string;
  description?: string;
}> = ({ id, name, value, checked, onChange, label, description }) => (
  <label 
    htmlFor={id} 
    className={`relative flex items-start gap-3 p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
      checked 
        ? 'border-primary-300 bg-primary-25 ring-1 ring-primary-300' 
        : 'border-neutral-200 bg-white hover:border-neutral-300 hover:bg-neutral-25'
    }`}
  >
    <input 
      type="radio" 
      id={id} 
      name={name} 
      value={value} 
      checked={checked} 
      onChange={onChange} 
      className="sr-only" 
    />
    <div className={`flex-shrink-0 w-4 h-4 rounded-full border-2 mt-0.5 transition-colors ${
      checked 
        ? 'border-primary-500 bg-primary-500' 
        : 'border-neutral-300'
    }`}>
      {checked && (
        <div className="w-full h-full rounded-full bg-white scale-50"></div>
      )}
    </div>
    <div className="flex-1 min-w-0">
      <div className="text-sm font-medium text-neutral-900">{label}</div>
      {description && (
        <div className="text-xs text-neutral-600 mt-1">{description}</div>
      )}
    </div>
  </label>
);

export const InputPanel: React.FC<InputPanelProps> = ({ onGenerate, isLoading }) => {
  const [sourceContent, setSourceContent] = useState('');
  const [sourceFileName, setSourceFileName] = useState('');
  const [patternInfo, setPatternInfo] = useState('');
  const [patternType, setPatternType] = useState('predefined');
  const [selectedPredefined, setSelectedPredefined] = useState<PredefinedPattern>(PredefinedPattern.JEE);
  const [patternFileName, setPatternFileName] = useState('');
  
  const handleSourceFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSourceFileName(file.name);
      if (file.type === 'text/plain' || file.type === 'text/markdown') {
        const reader = new FileReader();
        reader.onload = (event) => {
          setSourceContent(event.target?.result as string);
        };
        reader.readAsText(file);
      } else {
        setSourceContent(`[Content from file: ${file.name}] - Please note: Non-text file content cannot be read directly. The AI will generate questions based on the topic suggested by the file name.`);
      }
    }
  };

  const handlePatternFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPatternFileName(file.name);
      setPatternInfo(`Generate a question paper using the structure and style of the uploaded file named "${file.name}".`);
    }
  };
  
  const constructPatternInfo = useCallback(() => {
    switch (patternType) {
      case 'predefined':
        return `Use the standard ${selectedPredefined} pattern. This includes typical sections, question types (e.g., MCQ, numerical), and marking schemes associated with this exam.`;
      case 'describe':
        return patternInfo;
      case 'upload':
        return `Generate a question paper using the structure and style of the uploaded file named "${patternFileName}".`;
      default:
        return 'A general, well-structured question paper with a mix of question types.';
    }
  }, [patternType, selectedPredefined, patternInfo, patternFileName]);

  const handleGenerateClick = () => {
    const finalPatternInfo = constructPatternInfo();
    onGenerate({ sourceContent, patternInfo: finalPatternInfo });
  };
  
  const isGenerateDisabled = isLoading || !sourceContent || (!patternInfo && patternType === 'describe') && (!patternFileName && patternType === 'upload');

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex-shrink-0 p-6 border-b border-neutral-100">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center">
            <svg className="w-4 h-4 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-neutral-900">Question Paper Generator</h1>
            <p className="text-sm text-neutral-600">AI-powered assessment creation</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        {/* Step 1: Source Content */}
        <div>
          <StepHeader 
            stepNumber={1} 
            title="Source Content" 
            description="Provide the material from which questions will be generated"
          />
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Content Text
              </label>
              <textarea
                className="w-full h-32 px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none transition-colors placeholder-neutral-400"
                placeholder="Paste your syllabus, textbook chapter, or any content here..."
                value={sourceContent}
                onChange={(e) => setSourceContent(e.target.value)}
              />
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neutral-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-neutral-500">Or</span>
              </div>
            </div>
            
            <div>
              <label 
                className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-neutral-300 rounded-lg cursor-pointer bg-neutral-25 hover:bg-neutral-50 hover:border-neutral-400 transition-colors"
              >
                <div className="flex flex-col items-center justify-center">
                  <UploadIcon className="w-6 h-6 text-neutral-400 mb-1" />
                  <p className="text-sm text-neutral-600">
                    {sourceFileName ? sourceFileName : 'Upload content file'}
                  </p>
                  <p className="text-xs text-neutral-500">TXT, MD, or any file type</p>
                </div>
                <input type="file" className="hidden" onChange={handleSourceFileChange} />
              </label>
            </div>
          </div>
        </div>

        {/* Step 2: Question Pattern */}
        <div>
          <StepHeader 
            stepNumber={2} 
            title="Question Paper Pattern" 
            description="Define the structure and format of your question paper"
          />
          
          <div className="space-y-4">
            <div className="space-y-3">
              <RadioOption
                id="type-predefined"
                name="patternType"
                value="predefined"
                checked={patternType === 'predefined'}
                onChange={(e) => setPatternType(e.target.value)}
                label="Predefined Pattern"
                description="Choose from standard exam formats"
              />
              
              <RadioOption
                id="type-upload"
                name="patternType"
                value="upload"
                checked={patternType === 'upload'}
                onChange={(e) => setPatternType(e.target.value)}
                label="Upload Sample Paper"
                description="Use an existing paper as template"
              />
              
              <RadioOption
                id="type-describe"
                name="patternType"
                value="describe"
                checked={patternType === 'describe'}
                onChange={(e) => setPatternType(e.target.value)}
                label="Custom Pattern"
                description="Describe your own format"
              />
            </div>

            {patternType === 'predefined' && (
              <div className="mt-4">
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Select Exam Pattern
                </label>
                <select
                  className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
                  value={selectedPredefined}
                  onChange={(e) => setSelectedPredefined(e.target.value as PredefinedPattern)}
                >
                  {Object.values(PredefinedPattern).map((pattern) => (
                    <option key={pattern} value={pattern}>{pattern}</option>
                  ))}
                </select>
              </div>
            )}

            {patternType === 'upload' && (
              <div className="mt-4">
                <label 
                  className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-neutral-300 rounded-lg cursor-pointer bg-neutral-25 hover:bg-neutral-50 hover:border-neutral-400 transition-colors"
                >
                  <div className="flex flex-col items-center justify-center">
                    <DocumentTextIcon className="w-6 h-6 text-neutral-400 mb-1" />
                    <p className="text-sm text-neutral-600">
                      {patternFileName ? patternFileName : 'Upload sample paper'}
                    </p>
                    <p className="text-xs text-neutral-500">Any document format</p>
                  </div>
                  <input type="file" className="hidden" onChange={handlePatternFileChange} />
                </label>
              </div>
            )}

            {patternType === 'describe' && (
              <div className="mt-4">
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Describe Pattern
                </label>
                <textarea
                  className="w-full h-24 px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none transition-colors placeholder-neutral-400"
                  placeholder="e.g., 'Create a paper with 3 sections. Section A has 10 MCQs (1 mark each). Section B has 5 short answer questions (3 marks each)...'"
                  value={patternInfo}
                  onChange={(e) => setPatternInfo(e.target.value)}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Generate Button */}
      <div className="flex-shrink-0 p-6 border-t border-neutral-100">
        <button
          onClick={handleGenerateClick}
          disabled={isGenerateDisabled}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary-600 text-white text-sm font-semibold rounded-lg shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:bg-neutral-300 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? (
            <>
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Generate Question Paper
            </>
          )}
        </button>
      </div>
    </div>
  );
};
