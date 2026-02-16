import React from 'react';
import { Link } from 'react-router-dom';

const PageNotFoundError = () => {
  return (
    <div className="min-h-screen bg-[#f3f4f6] flex flex-col justify-center items-center p-4">
      
      <div className="bg-white p-8 md:p-12 rounded-lg shadow-xl w-full max-w-lg text-center">
        
        <h2 className="text-6xl md:text-8xl font-bold text-[#2563eb]">
          404
        </h2>
        
        <h1 className="text-3xl md:text-4xl font-semibold text-[#1f2937] mt-4">
          Page Not Found
        </h1>
        
        <p className="text-[#6b7280] mt-4 text-lg leading-relaxed">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>
        
        <Link 
          to="/dashboard" 
          className="mt-8 inline-block px-6 py-3 bg-[#2563eb] text-white
                     rounded-lg font-semibold shadow-md
                     transition-colors duration-300 hover:bg-[#1e40af]"
        >
          Go to Dashboard
        </Link>
        
      </div>

    </div>
  );
};

export default PageNotFoundError;