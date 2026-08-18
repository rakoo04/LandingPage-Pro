import React from 'react';
import { HistoryItem } from '../types';
import { Clock, ChevronRight, Trash2 } from 'lucide-react';

interface HistorySidebarProps {
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onClear: () => void;
  currentId?: string;
}

export const HistorySidebar: React.FC<HistorySidebarProps> = ({ history, onSelect, onClear, currentId }) => {
  if (history.length === 0) return null;

  return (
    <div className="w-full lg:w-64 flex-shrink-0 bg-white border-r border-gray-200 h-full flex flex-col">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-semibold text-gray-700 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                History
            </h3>
            <button onClick={onClear} className="text-xs text-red-500 hover:text-red-700 hover:bg-red-50 p-1 rounded">
                Clear
            </button>
        </div>
        <div className="flex-1 overflow-y-auto">
            {history.map((item) => (
                <button
                    key={item.id}
                    onClick={() => onSelect(item)}
                    className={`w-full text-left p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors flex justify-between items-center group
                        ${currentId === item.id ? 'bg-indigo-50 border-indigo-100' : ''}
                    `}
                >
                    <div className="min-w-0">
                        <p className={`font-medium text-sm truncate ${currentId === item.id ? 'text-indigo-900' : 'text-gray-900'}`}>
                            {item.input.productName || 'Untitled Project'}
                        </p>
                        <p className="text-xs text-gray-400 mt-1 truncate">
                            {new Date(item.timestamp).toLocaleDateString()} • {new Date(item.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </p>
                    </div>
                    <ChevronRight className={`w-4 h-4 text-gray-300 ${currentId === item.id ? 'text-indigo-400' : ''}`} />
                </button>
            ))}
        </div>
    </div>
  );
};