import React, { useState } from 'react';
import { GeneratedCopy } from '../types';
import { Copy, Check, Download, Share, RefreshCw } from 'lucide-react';

interface OutputDisplayProps {
  data: GeneratedCopy;
  onRegenerate: () => void;
  isLoading: boolean;
}

export const OutputDisplay: React.FC<OutputDisplayProps> = ({ data, onRegenerate, isLoading }) => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const handleCopy = (text: string, sectionKey: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionKey);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const handleExport = (format: 'markdown' | 'txt') => {
    let content = "";
    if (format === 'markdown') {
      content = `# ${data.headline}\n\n## ${data.subheadline}\n\n### Problem\n${data.problem}\n\n### Agitate\n${data.agitate}\n\n### Solution\n${data.solution}\n\n### Benefits\n${data.benefits}\n\n### Social Proof\n${data.socialProof}\n\n### CTA\n${data.cta}\n\n---\n*Notes: ${data.notes}*`;
    } else {
      content = `HEADLINE: ${data.headline}\n\nSUBHEADLINE: ${data.subheadline}\n\nPROBLEM:\n${data.problem}\n\nAGITATE:\n${data.agitate}\n\nSOLUTION:\n${data.solution}\n\nBENEFITS:\n${data.benefits}\n\nSOCIAL PROOF:\n${data.socialProof}\n\nCTA:\n${data.cta}`;
    }

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `landing-page-copy.${format === 'markdown' ? 'md' : 'txt'}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!data.headline && !isLoading) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-gray-400 p-8 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <Copy className="w-8 h-8 text-gray-300" />
        </div>
        <p className="text-lg font-medium">Your generated copy will appear here.</p>
        <p className="text-sm">Fill out the form to get started.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Generated Copy</h2>
        <div className="flex gap-2">
            <button
                onClick={onRegenerate}
                disabled={isLoading}
                className="p-2 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium"
                title="Regenerate all"
            >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Regenerate</span>
            </button>
          <div className="h-6 w-px bg-gray-300 mx-1"></div>
          <button
            onClick={() => handleExport('txt')}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors text-sm font-medium"
            title="Export as Text"
          >
            TXT
          </button>
          <button
            onClick={() => handleExport('markdown')}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors text-sm font-medium"
            title="Export as Markdown"
          >
            MD
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-6 pb-12">
        {/* Sections Map */}
        {[
          { key: 'headline', label: 'Headline', content: data.headline },
          { key: 'subheadline', label: 'Subheadline', content: data.subheadline },
          { key: 'problem', label: 'Problem', content: data.problem },
          { key: 'agitate', label: 'Agitate', content: data.agitate },
          { key: 'solution', label: 'Solution', content: data.solution },
          { key: 'benefits', label: 'Benefits', content: data.benefits },
          { key: 'socialProof', label: 'Social Proof', content: data.socialProof },
          { key: 'cta', label: 'CTA', content: data.cta },
          { key: 'notes', label: "Copywriter's Notes", content: data.notes, isNote: true },
        ].map((section) => (
          <div 
            key={section.key} 
            className={`group relative bg-white border rounded-xl p-5 shadow-sm transition-all hover:shadow-md
                ${section.isNote ? 'border-amber-200 bg-amber-50' : 'border-gray-200'}
            `}
          >
            <div className="flex justify-between items-start mb-2">
              <span className={`text-xs font-bold uppercase tracking-wider ${section.isNote ? 'text-amber-700' : 'text-gray-400'}`}>
                {section.label}
              </span>
              <button
                onClick={() => handleCopy(section.content, section.key)}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 hover:bg-gray-100 rounded-md text-gray-500"
                title="Copy to clipboard"
              >
                {copiedSection === section.key ? (
                  <Check className="w-4 h-4 text-green-600" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
            <div className={`whitespace-pre-wrap text-gray-800 leading-relaxed ${section.key === 'headline' ? 'text-xl font-bold' : 'text-base'}`}>
              {section.content || <span className="text-gray-300 italic">Generating...</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};