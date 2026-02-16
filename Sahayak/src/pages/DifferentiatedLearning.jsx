import React, { useState, useRef, useEffect } from 'react';
import { BsUpload, BsX, BsFileEarmarkPdf } from 'react-icons/bs'; // Icons for upload

const DifferentiatedLearning = () => {
  // --- 1. State Management ---
  const [uploadedFiles, setUploadedFiles] = useState([]); 
  const [selectedGrades, setSelectedGrades] = useState([]); 
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef(null); 

  // --- 2. Memory Leak Cleanup for file previews ---
  useEffect(() => {
    return () => {
      uploadedFiles.forEach(file => URL.revokeObjectURL(file.preview));
    };
  }, [uploadedFiles]);

  // --- 3. File Handling Logic ---
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    
    uploadedFiles.forEach(file => URL.revokeObjectURL(file.preview));
    
    // Limit to 5 files
    const limitedFiles = files.slice(0, 5);
    
    const fileObjects = limitedFiles.map(file => ({
      originalFile: file, 
      name: file.name,
      type: file.type,
      preview: URL.createObjectURL(file) 
    }));
    setUploadedFiles(fileObjects);
  };

  const handleRemoveFile = (indexToRemove) => {
    const fileToRevoke = uploadedFiles[indexToRemove];
    URL.revokeObjectURL(fileToRevoke.preview); 
    
    setUploadedFiles(files => files.filter((_, index) => index !== indexToRemove));
    
    if (fileInputRef.current) {
      fileInputRef.current.value = null;
    }
  };

  // --- 4. Form Handling Logic ---
  const handleGradeChange = (e) => {
    const selectedOptions = Array.from(e.target.selectedOptions, option => option.value);
    setSelectedGrades(selectedOptions);
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    setError('');
    setResult('');
    
    if (uploadedFiles.length === 0) {
      setError('Please upload at least one file.');
      return;
    }
    if (selectedGrades.length === 0) {
      setError('Please select at least one grade level.');
      return;
    }

    setIsLoading(true);

    // --- REAL API CALL (Using FormData) ---
    const formData = new FormData();
    // 1. Append files to the 'files' field (name must match Multer setting)
    uploadedFiles.forEach(file => {
      formData.append('files', file.originalFile, file.name);
    });
    // 2. Append the selected grades
    formData.append('grades', selectedGrades.join(', ')); 

    try {
      // NOTE: We do NOT set 'Content-Type': 'application/json'. 
      // The browser automatically sets it to 'multipart/form-data'.
      const response = await fetch('http://localhost:3000/api/differentiate', {
        method: 'POST',
        body: formData, 
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate worksheets.');
      }
      
      setResult(data.content);

    } catch (err) {
      setError(err.message || 'An unknown error occurred during processing.');
    } finally {
      setIsLoading(false);
    }
    // --- END OF REAL API CALL ---
  };

  return (
    // Hardcoded styles for layout
    <div className="max-w-3xl mx-auto p-6 md:p-8 bg-white rounded-lg shadow-md">
      <h1 className="text-3xl font-semibold text-[#1f2937] mb-6">
        Differentiated Learning
      </h1>

      <form onSubmit={handleGenerate}>
        {/* --- 1. Upload Section --- */}
        <div 
          className="mt-8 p-8 border-2 border-dashed border-[#6b7280] rounded-lg text-center"
        >
          {uploadedFiles.length > 0 ? (
            <div className="space-y-4">
              {uploadedFiles.map((file, index) => (
                <div key={index} 
                  className="border border-gray-200 p-3 rounded-lg flex items-center gap-4 text-left"
                >
                  {file.type.startsWith('image/') ? (
                    <img src={file.preview} alt="Preview" 
                         className="w-16 h-16 object-cover rounded-md flex-shrink-0" />
                  ) : (
                    <BsFileEarmarkPdf className="text-4xl text-[#6b7280] flex-shrink-0" />
                  )}
                  <span className="font-medium text-[#1f2937] truncate">{file.name}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveFile(index)}
                    className="ml-auto bg-red-100 text-red-700 px-3 py-1 rounded-md text-sm font-medium flex items-center gap-1 hover:bg-red-200 transition-colors"
                  >
                    <BsX className="text-base" /> Remove
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <>
              <BsUpload className="text-5xl text-[#6b7280] mb-4 mx-auto" />
              <p className="text-[#1f2937] mb-4">
                Upload textbook pages to generate differentiated worksheets (Max 5 files)
              </p>
            </>
          )}

          <input
            type="file" id="fileInput" className="hidden"
            accept="image/*,.pdf" multiple
            ref={fileInputRef}
            onChange={handleFileChange}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current.click()}
            className="mt-4 px-6 py-3 bg-[#2563eb] text-white rounded-lg cursor-pointer transition-colors hover:bg-[#1e40af]"
          >
            {uploadedFiles.length > 0 ? 'Change/Add Files' : 'Choose Files'}
          </button>
        </div>

        {/* --- 2. Grade Selector --- */}
        <div className="mt-8">
          <label htmlFor="gradeSelect" className="block mb-2 font-medium text-[#1f2937]">
            Select Target Grade Levels:
          </label>
          <select
            id="gradeSelect" multiple
            value={selectedGrades}
            onChange={handleGradeChange}
            className="w-full p-2 border border-gray-400 rounded-lg mb-4 h-32"
          >
            <option value="1">Grade 1</option>
            <option value="2">Grade 2</option>
            <option value="3">Grade 3</option>
            <option value="4">Grade 4</option>
            <option value="5">Grade 5</option>
          </select>
        </div>

        {/* --- 3. Generate Button & Results --- */}
        <button
          type="submit"
          disabled={isLoading || uploadedFiles.length === 0 || selectedGrades.length === 0}
          className="w-full py-3 bg-[#2563eb] text-white rounded-lg font-semibold 
                     transition-colors duration-300 hover:bg-[#1e40af]
                     disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Generating...' : 'Generate Worksheets'}
        </button>

        {error && (
          <div className="text-center text-[rgb(255,79,48)] font-medium mt-4">{error}</div>
        )}

        {/* --- 4. Preview/Result Section --- */}
        {result && (
          <div className="mt-8">
            <h2 className="text-xl font-semibold text-[#1f2937] mb-4">
              Generated Worksheets
            </h2>
            <div className="p-4 border border-gray-300 rounded-lg min-h-[200px] bg-[#f3f4f6] text-[#1f2937] whitespace-pre-wrap">
              {result}
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default DifferentiatedLearning;