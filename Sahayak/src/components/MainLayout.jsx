import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx'; 
import { BsArrowLeft } from 'react-icons/bs'; // 1. Import the back arrow icon

const MainLayout = () => {
  const navigate = useNavigate(); // 2. Get the navigate function
  const { user, logout } = useAuth(); 
  const userName = user ? user.name : "Guest"; 

  const handleLogout = () => {
    logout(); // 4. Call the context logout function
    navigate('/signin');
  };

  return (
    // Hardcoded bg-light: bg-[#f3f4f6]
    <div className="min-h-screen bg-[#f3f4f6]"> 
      <header className="bg-white shadow">
        <div className="flex justify-between items-center max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          
          {/* --- 3. THIS IS THE NEW PART --- */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)} // 4. Tell it to go back one page
              className="p-2 rounded-full text-[#1f2937] hover:bg-[#f3f4f6] transition-colors"
              title="Go Back"
            >
              <BsArrowLeft className="w-5 h-5" />
            </button>
            {/* ----------------------------- */}

            {/* Hardcoded text-primary: text-[#2563eb] */}
            <Link to="/dashboard" className="text-2xl font-bold text-[#2563eb] no-underline">
              Sahayak
            </Link>
          </div>

          <div className="flex items-center gap-4">
            {/* Hardcoded text-brand-text: text-[#1f2937] */}
            <span className="text-[#1f2937] font-medium">{userName}</span>
            <button
              onClick={handleLogout}
              // Hardcoded bg-primary and hover:bg-secondary
              className="px-4 py-2 bg-[#2563eb] text-white rounded-md cursor-pointer
                         transition-colors duration-300 hover:bg-[#1e40af]"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;