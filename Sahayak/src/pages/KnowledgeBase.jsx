import React, { useState } from 'react';

const KnowledgeBase = () => {
  // --- 1. State Management ---
  const [question, setQuestion] = useState('');
  const [language, setLanguage] = useState('en');
  const [answer, setAnswer] = useState('');
  const [history, setHistory] = useState([]);
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // --- 2. Core Search Logic ---
  const runSearch = async (searchQuery, searchLang) => {
    if (!searchQuery) {
      setError('Please enter a question');
      return;
    }

    setIsLoading(true);
    setError('');
    setAnswer('');

    // --- THIS IS THE UPDATED PART ---
    try {
      const response = await fetch('http://localhost:3000/api/knowledge-base', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: searchQuery,
          language: searchLang
        })
      });
      
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get answer');
      }

      setAnswer(data.content); // Set the REAL answer from Gemini

    } catch (err) {
      console.error('Error fetching answer:', err);
      setError(err.message || 'An error occurred.');
    } finally {
      setIsLoading(false);
    }
    // --- END OF UPDATED PART ---

    // --- 3. History Management (This stays the same) ---
    setHistory(prevHistory => {
      const filteredHistory = prevHistory.filter(item => item !== searchQuery);
      return [searchQuery, ...filteredHistory].slice(0, 5);
    });
  };

  // --- 4. Event Handlers ---
  const handleFormSubmit = (e) => {
    e.preventDefault();
    runSearch(question, language);
  };

  const handleHistoryClick = (historyQuestion) => {
    setQuestion(historyQuestion);
    runSearch(historyQuestion, language);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 md:p-8 bg-white rounded-lg shadow-md">
      <h1 className="text-3xl font-semibold text-[#1f2937] mb-6">
        Knowledge Base
      </h1>

      {/* --- Search Form --- */}
      <form onSubmit={handleFormSubmit} className="mt-8">
        {/* .form-input-lg */}
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Enter your question here..."
          className="w-full p-4 border border-gray-400 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-[#60a5fa]"
        />
        {/* .form-select */}
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#60a5fa] mt-4"
        >
          <option value="en">English</option>
          <option value="hi">Hindi</option>
          <option value="bn">Bengali</option>
          <option value="te">Telugu</option>
          <option value="ta">Tamil</option>
          <option value="mr">Marathi</option>
        </select>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 mt-4 bg-[#2563eb] text-white rounded-lg font-semibold 
                     flex items-center justify-center gap-2
                     transition-colors duration-300 hover:bg-[#1e40af]
                     disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          <span className="material-icons">search</span>
          {isLoading ? 'Searching...' : 'Get Answer'}
        </button>
        
        {error && (
          <div className="text-center text-[rgb(255,79,48)] font-medium mt-4">{error}</div>
        )}
      </form>

      {/* --- Results Section (Conditional) --- */}
      {answer && !isLoading && (
        <div className="mt-8">
          {/* .result-card */}
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h3 className="text-xl font-semibold text-[#1f2937] mb-2">Answer</h3>
            <p className="text-[#1f2937] leading-relaxed whitespace-pre-wrap">
              {answer}
            </p>
          </div>
        </div>
      )}

      {/* --- History Section --- */}
      <div className="mt-8 pt-8 border-t border-gray-200">
        <h2 className="text-xl font-semibold text-[#1f2937] mb-4">
          Recent Questions
        </h2>
        {history.length > 0 ? (
          // .history-list
          <ul className="list-none space-y-2">
            {history.map((item, index) => (
              <li
                key={index}
                onClick={() => handleHistoryClick(item)}
                // .history-item
                className="p-4 border-b border-gray-100 rounded-md cursor-pointer transition-colors duration-200 hover:bg-gray-100"
              >
                {item}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[#6b7280]">Your recent questions will appear here.</p>
        )}
      </div>
    </div>
  );
};

export default KnowledgeBase;