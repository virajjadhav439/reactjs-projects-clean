import React, { useState, useRef, useEffect } from 'react';
import { BsBrush } from 'react-icons/bs';

const VisualAids = () => {
  const [description, setDescription] = useState('');
  const [style, setStyle] = useState('simple');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [resultDescription, setResultDescription] = useState(''); // Stores the AI text description
  
  // Ref for the Canvas element
  const canvasRef = useRef(null);

  // --- Canvas Drawing Logic ---
  // This hook runs whenever the AI generates new instructions
  useEffect(() => {
    if (resultDescription && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      
      // Clear canvas and set background
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#f3f4f6'; // Light gray background
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Display the generated text description as a visual placeholder/guide
      ctx.fillStyle = '#1f2937'; // Text color
      ctx.font = '16px "Segoe UI"';
      ctx.textAlign = 'center';
      
      const maxWidth = canvas.width - 40;
      const lineHeight = 24;
      let x = canvas.width / 2;
      let y = 30;

      const title = "--- AI GENERATED BLACKBOARD INSTRUCTIONS ---";
      ctx.fillText(title, x, y);
      y += 40; // Space after title
      
      // Split the result text into lines that fit the canvas width
      let words = resultDescription.split(' ');
      let line = '';
      
      for(let n = 0; n < words.length; n++) {
        let testLine = line + words[n] + ' ';
        let metrics = ctx.measureText(testLine);
        let testWidth = metrics.width;
        
        if (testWidth > maxWidth && n > 0) {
          ctx.fillText(line, x, y);
          line = words[n] + ' ';
          y += lineHeight;
        } else {
          line = testLine;
        }
      }
      ctx.fillText(line, x, y);
    }

  }, [resultDescription]);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!description.trim()) {
      setError('Please describe what you want to draw');
      return;
    }

    setIsLoading(true);
    setResultDescription('');

    // --- REAL API CALL ---
    try {
      const response = await fetch('http://localhost:3000/api/visual-aid', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description, style })
      });
      
      const data = await response.json(); 

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate instructions.');
      }
      
      // Set the AI's descriptive text, which triggers the useEffect hook above
      setResultDescription(data.content); 

    } catch (err) {
      console.error('Error fetching visual aid:', err);
      setError(err.message || 'An error occurred.');
    } finally {
      setIsLoading(false);
    }
    // --- END OF REAL API CALL ---
  };

  const handleDownload = () => {
    if (!canvasRef.current) return;
    
    const link = document.createElement('a');
    link.download = 'sahayak-blackboard-guide.png';
    // Get image data from the canvas
    link.href = canvasRef.current.toDataURL('image/png'); 
    link.click();
  };

  return (
    <div className="max-w-3xl mx-auto p-6 md:p-8 bg-white rounded-lg shadow-md">
      <h1 className="text-3xl font-semibold text-[#1f2937] mb-6">
        Visual Aids Generator
      </h1>

      {/* --- Input Form --- */}
      <form onSubmit={handleGenerate} className="mt-8">
        <div className="mb-6">
          <label htmlFor="descriptionInput" className="block mb-2 font-medium text-[#1f2937]">
            Describe what you want to draw:
          </label>
          <textarea
            id="descriptionInput"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg min-h-[150px] resize-vertical focus:outline-none focus:ring-2 focus:ring-[#60a5fa]"
            placeholder="Example: A simple diagram of the water cycle with clouds, rain, and evaporation"
          />
        </div>

        <div className="mb-6">
          <label htmlFor="styleSelect" className="block mb-2 font-medium text-[#1f2937]">
            Drawing Style:
          </label>
          <select
            id="styleSelect"
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#60a5fa]"
          >
            <option value="simple">Simple Lines (Easy to draw on blackboard)</option>
            <option value="detailed">Detailed (For handouts)</option>
            <option value="cartoon">Cartoon Style (For younger students)</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 bg-[#2563eb] text-white rounded-lg font-semibold 
                     flex items-center justify-center gap-2
                     transition-colors duration-300 hover:bg-[#1e40af]
                     disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          <BsBrush className="inline text-lg" />
          {isLoading ? 'Generating Instructions...' : 'Generate Drawing Instructions'}
        </button>
        
        {error && (
          <div className="text-center text-[rgb(255,79,48)] font-medium mt-4">{error}</div>
        )}
      </form>

      {/* --- Preview Section (Conditional) --- */}
      {resultDescription && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-[#1f2937] mb-4">
            Blackboard Drawing Guide
          </h2>
          <p className="text-sm text-[#6b7280] mb-2">
            The AI provides step-by-step instructions below, which are rendered visually on the canvas for easy reading.
          </p>
          {/* Attach the ref here */}
          <canvas
            ref={canvasRef} 
            width="600"
            height="400"
            className="w-full border border-gray-300 rounded-lg mb-4"
          />
          <button
            onClick={handleDownload}
            className="px-6 py-3 bg-[#60a5fa] text-white rounded-lg font-semibold
                       flex items-center gap-2 transition-colors hover:bg-[#2563eb]"
          >
            <span className="material-icons">download</span>
            Download Guide as Image
          </button>
        </div>
      )}

      {/* --- Tips Section --- */}
      <div className="mt-8 p-6 bg-[#f3f4f6] rounded-lg">
        <h2 className="text-xl font-semibold text-[#1f2937] mb-4">
          Tips for Better Results
        </h2>
        <ul className="list-none space-y-3">
          <li className="flex items-center gap-3 text-[#1f2937]">
            <span className="material-icons text-[#2563eb]">lightbulb</span>
            Be specific about the elements (e.g., "draw a house with a green roof").
          </li>
          <li className="flex items-center gap-3 text-[#1f2937]">
            <span className="material-icons text-[#2563eb]">format_size</span>
            Request simple shapes and minimal shading for blackboard reproduction.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default VisualAids;