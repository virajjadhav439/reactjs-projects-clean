import React, { useState } from 'react';

const Generate = () => {
  // --- 1. State Management ---
  const [contentType, setContentType] = useState('story');
  const [language, setLanguage] = useState('english');
  const [prompt, setPrompt] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [resultContent, setResultContent] = useState('');

  // --- 2. Event Handling ---
  const handleGenerate = async (e) => {
    e.preventDefault(); 
    setIsLoading(true);
    setError('');
    setResultContent('');

    // --- THIS IS THE UPDATED PART ---
    try {
      const response = await fetch('http://localhost:3000/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contentType, language, prompt }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate content');
      }

      setResultContent(data.content); // Set the REAL content from Gemini

    } catch (err) {
      console.error('Error fetching from server:', err);
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
    // --- END OF UPDATED PART ---
  };

  return (
    <>
      <section className="bg-white p-6 md:p-8 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-semibold text-[#1f2937] mb-6">
          Generate Educational Content
        </h2>
        
        <form onSubmit={handleGenerate}>
          {/* Content Type */}
          <div className="mb-6">
            <label htmlFor="contentType" className="block mb-2 font-medium text-[#1f2937]">
              Content Type
            </label>
            <select
              id="contentType" value={contentType}
              onChange={(e) => setContentType(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#60a5fa]"
            >
              <option value="story">Story</option>
              <option value="worksheet">Worksheet</option>
              <option value="explanation">Concept Explanation</option>
              <option value="visual">Visual Aid Description</option>
            </select>
          </div>

          {/* Language */}
          <div className="mb-6">
            <label htmlFor="language" className="block mb-2 font-medium text-[#1f2937]">
              Language
            </label>
            <select
              id="language" value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#60a5fa]"
            >
              <option value="english">English</option>
              <option value="hindi">Hindi</option>
              <option value="marathi">Marathi</option>
              <option value="gujarati">Gujarati</option>
              <option value="tamil">Tamil</option>
              <option value="telugu">Telugu</option>
            </select>
          </div>

          {/* Prompt */}
          <div className="mb-6">
            <label htmlFor="prompt" className="block mb-2 font-medium text-[#1f2937]">
              Describe what you want to generate
            </label>
            <textarea
              id="prompt" value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              required
              placeholder="Example: Create a story about farmers to explain different soil types"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg min-h-[150px] resize-vertical focus:outline-none focus:ring-2 focus:ring-[#60a5fa]"
            />
          </div>
          
          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-[#2563eb] text-white rounded-lg font-semibold transition-colors duration-300 hover:bg-[#1e40af] disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Generating...' : 'Generate Content'}
          </button>
          
          {isLoading && (
            <div className="text-center text-[#6b7280] mt-4">
              Generating content, please wait...
            </div>
          )}
          
          {error && (
            <div className="text-center text-[rgb(255,79,48)] font-medium mt-4">
              {error}
            </div>
          )}
        </form>
      </section>

      {resultContent && (
        <section className="bg-white p-6 md:p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-[#1f2937] mb-6">
            Generated Content
          </h2>
          <div className="whitespace-pre-wrap text-[#1f2937] leading-relaxed">
            {resultContent}
          </div>
        </section>
      )}
    </>
  );
};

export default Generate;