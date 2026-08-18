import React, { useCallback } from 'react';
import { UserInput } from '../types';
import { Loader2, Sparkles } from 'lucide-react';

interface InputFormProps {
  input: UserInput;
  onChange: (input: UserInput) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ input, onChange, onSubmit, isLoading }) => {
  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    onChange({ ...input, [name]: value });
  }, [input, onChange]);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col gap-6 h-full">
      <div className="border-b border-gray-100 pb-4">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-600" />
          Product Details
        </h2>
        <p className="text-sm text-gray-500 mt-1">Fill in the core details to generate your copy.</p>
      </div>

      <div className="space-y-5 flex-1 overflow-y-auto pr-2 custom-scrollbar">
        
        {/* Product Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Product Name</label>
          <input
            type="text"
            name="productName"
            value={input.productName}
            onChange={handleChange}
            placeholder="e.g. LandingPage Pro"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          />
        </div>

        {/* Target Audience */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Target Audience</label>
          <textarea
            name="targetAudience"
            value={input.targetAudience}
            onChange={handleChange}
            rows={2}
            placeholder="e.g. SaaS founders who hate writing copy but need high conversions."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors resize-none"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">One Sentence Description</label>
          <textarea
            name="description"
            value={input.description}
            onChange={handleChange}
            rows={2}
            placeholder="e.g. An AI tool that instantly generates battle-tested landing page copy."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors resize-none"
          />
        </div>

        {/* Differentiator */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Key Differentiator</label>
          <textarea
            name="differentiator"
            value={input.differentiator}
            onChange={handleChange}
            rows={2}
            placeholder="e.g. Uses proven psychological frameworks (PAS) instead of generic AI fluff."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors resize-none"
          />
        </div>

        {/* Goal */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Conversion Goal</label>
          <input
            type="text"
            name="conversionGoal"
            value={input.conversionGoal}
            onChange={handleChange}
            placeholder="e.g. Free Trial Sign up"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          />
        </div>

        {/* Proof */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Proof Elements</label>
          <textarea
            name="proofElements"
            value={input.proofElements}
            onChange={handleChange}
            rows={2}
            placeholder="e.g. Used by 500+ indie hackers."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors resize-none"
          />
        </div>

        {/* Tone */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Tone</label>
          <select
            name="tone"
            value={input.tone}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-white"
          >
            <option value="Conversational">Conversational</option>
            <option value="Direct">Direct</option>
            <option value="Bold">Bold</option>
          </select>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-100">
        <button
          onClick={onSubmit}
          disabled={isLoading || !input.productName}
          className={`w-full py-3 px-4 rounded-xl text-white font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg
            ${isLoading || !input.productName 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98]'
            }`}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Generating Copy...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Generate Landing Page
            </>
          )}
        </button>
      </div>
    </div>
  );
};