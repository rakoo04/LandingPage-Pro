import React, { useState, useEffect } from 'react';
import { InputForm } from './components/InputForm';
import { OutputDisplay } from './components/OutputDisplay';
import { HistorySidebar } from './components/HistorySidebar';
import { UserInput, GeneratedCopy, HistoryItem } from './types';
import { INITIAL_INPUT } from './constants';
import { generateLandingPageCopy } from './services/geminiService';
import { Menu, X, Github } from 'lucide-react';

const App: React.FC = () => {
  const [input, setInput] = useState<UserInput>(INITIAL_INPUT);
  const [output, setOutput] = useState<GeneratedCopy>({
    headline: "",
    subheadline: "",
    problem: "",
    agitate: "",
    solution: "",
    benefits: "",
    socialProof: "",
    cta: "",
    notes: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [currentHistoryId, setCurrentHistoryId] = useState<string | undefined>(undefined);
  const [showMobileHistory, setShowMobileHistory] = useState(false);

  // Load history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('landingPageHistory');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem('landingPageHistory', JSON.stringify(history));
  }, [history]);

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const generated = await generateLandingPageCopy(input);
      setOutput(generated);
      
      const newHistoryItem: HistoryItem = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        input: { ...input },
        output: generated
      };
      
      setHistory(prev => [newHistoryItem, ...prev]);
      setCurrentHistoryId(newHistoryItem.id);

    } catch (error) {
      alert("Failed to generate copy. Please check your API key and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleHistorySelect = (item: HistoryItem) => {
    setInput(item.input);
    setOutput(item.output);
    setCurrentHistoryId(item.id);
    setShowMobileHistory(false);
  };

  const handleClearHistory = () => {
    if(confirm("Clear all history?")) {
        setHistory([]);
        localStorage.removeItem('landingPageHistory');
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
                className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-md"
                onClick={() => setShowMobileHistory(!showMobileHistory)}
            >
                {showMobileHistory ? <X className="w-5 h-5"/> : <Menu className="w-5 h-5"/>}
            </button>
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-sm">
                    L
                </div>
                <span className="font-bold text-xl tracking-tight text-gray-900">LandingPage<span className="text-indigo-600">Pro</span></span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4 text-sm font-medium text-gray-500">
             <a href="#" className="hover:text-indigo-600 transition-colors">How it works</a>
             <a href="#" className="hover:text-indigo-600 transition-colors">Pricing</a>
          </div>
        </div>
      </nav>

      <div className="flex-1 flex overflow-hidden">
        
        {/* Sidebar (Desktop) */}
        <div className="hidden lg:block h-[calc(100vh-64px)] sticky top-16">
            <HistorySidebar 
                history={history} 
                onSelect={handleHistorySelect} 
                onClear={handleClearHistory}
                currentId={currentHistoryId} 
            />
        </div>

        {/* Sidebar (Mobile Overlay) */}
        {showMobileHistory && (
            <div className="fixed inset-0 z-20 bg-gray-800/50 lg:hidden" onClick={() => setShowMobileHistory(false)}>
                <div className="w-64 bg-white h-full shadow-xl" onClick={e => e.stopPropagation()}>
                    <HistorySidebar 
                        history={history} 
                        onSelect={handleHistorySelect}
                        onClear={handleClearHistory} 
                        currentId={currentHistoryId} 
                    />
                </div>
            </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[calc(100vh-8rem)] min-h-[800px]">
                    
                    {/* Left: Input */}
                    <div className="h-full">
                        <InputForm 
                            input={input} 
                            onChange={setInput} 
                            onSubmit={handleGenerate} 
                            isLoading={isLoading} 
                        />
                    </div>

                    {/* Right: Output */}
                    <div className="h-full">
                        <OutputDisplay 
                            data={output} 
                            onRegenerate={handleGenerate}
                            isLoading={isLoading} 
                        />
                    </div>

                </div>
            </div>
        </main>
      </div>
    </div>
  );
};

export default App;