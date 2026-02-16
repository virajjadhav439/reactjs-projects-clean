import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx'; // 1. Import the hook
// --- THIS IS THE NEW PART ---
// We import the specific icons we need from the 'Bootstrap Icons' (bs) set
import { 
  BsBook, 
  BsMortarboard, 
  BsChatSquareText, 
  BsPencil, 
  BsMic, 
  BsCalendarEvent 
} from 'react-icons/bs';
// ----------------------------

const Dashboard = () => {
  const { user } = useAuth(); // 2. Get the user from the context
  const fullName = user ? user.name : 'Guest'; // 3. Get the full name

  return (
    <>
      <section className="text-center mb-12">
        {/* 4. This is the change you requested! */}
        <h1 className="text-3xl font-semibold text-gray-900 mb-4">Hello, {fullName}!</h1>
        <p className="text-lg text-gray-600">Welcome to your AI-powered teaching assistant.</p>
      </section>

      {/* This is the fixed code.
        It uses the correct "material-icons" class.
        It uses hardcoded hex values like text-[#2563eb] instead of text-primary.
      */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        <Link 
          to="/generate" 
          className="bg-white p-8 rounded-lg shadow-lg no-underline text-gray-900 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          {/* This is the icon fix: Replaced <span> with <BsBook> */}
          <BsBook className="text-4xl text-[#2563eb] mb-4 block" />
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Generate Content</h2>
          <p className="text-gray-600 leading-relaxed">
            Create localized stories, worksheets, and visual aids in multiple languages using AI.
          </p>
        </Link>

        <Link 
          to="/differentiated-learning" 
          className="bg-white p-8 rounded-lg shadow-lg no-underline text-gray-900 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          {/* This is the icon fix: Replaced <span> with <BsMortarboard> */}
          <BsMortarboard className="text-4xl text-[#2563eb] mb-4 block" />
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Differentiated Learning</h2>
          <p className="text-gray-600 leading-relaxed">
            Upload textbook pages to generate worksheets tailored for different grade levels.
          </p>
        </Link>

        <Link 
          to="/knowledge-base" 
          className="bg-white p-8 rounded-lg shadow-lg no-underline text-gray-900 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          {/* This is the icon fix: Replaced <span> with <BsChatSquareText> */}
          <BsChatSquareText className="text-4xl text-[#2563eb] mb-4 block" />
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Knowledge Base</h2>
          <p className="text-gray-600 leading-relaxed">
            Get instant, simple explanations for complex student questions in local languages.
          </p>
        </Link>

        <Link 
          to="/visual-aids" 
          className="bg-white p-8 rounded-lg shadow-lg no-underline text-gray-900 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          {/* This is the icon fix: Replaced <span> with <BsPencil> */}
          <BsPencil className="text-4xl text-[#2563eb] mb-4 block" />
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Visual Aids</h2>
          <p className="text-gray-600 leading-relaxed">
            Generate simple drawings and charts that can be easily replicated on a blackboard.
          </p>
        </Link>

        <Link 
          to="/reading-assessment" 
          className="bg-white p-8 rounded-lg shadow-lg no-underline text-gray-900 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          {/* This is the icon fix: Replaced <span> with <BsMic> */}
          <BsMic className="text-4xl text-[#2563eb] mb-4 block" />
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Reading Assessment</h2>
          <p className="text-gray-600 leading-relaxed">
            Conduct audio-based reading assessments using advanced speech recognition.
          </p>
        </Link>

        <Link 
          to="/lesson-planner" 
          className="bg-white p-8 rounded-lg shadow-lg no-underline text-gray-900 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          {/* This is the icon fix: Replaced <span> with <BsCalendarEvent> */}
          <BsCalendarEvent className="text-4xl text-[#2563eb] mb-4 block" />
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Lesson Planner</h2>
          <p className="text-gray-600 leading-relaxed">
            Create AI-powered weekly lesson plans that structure activities efficiently.
          </p>
        </Link>

      </div>
    </>
  );
};

export default Dashboard;