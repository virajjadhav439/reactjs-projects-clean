import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    // We use a React fragment because there's no single root container
    <>
      <header className="bg-linear-to-r from-[#2563eb] to-[#1e40af] text-white py-4">
        <nav className="max-w-7xl mx-auto px-8 flex justify-between items-center">
          <Link to="/" className="text-3xl font-bold no-underline text-white">
            Sahayak
          </Link>
          {/* Hides nav links on mobile, shows on medium screens and up */}
          <div className="hidden md:flex items-center space-x-8">
            {/* These are hash links, so we use regular <a> tags */}
            <a href="#features" className="text-white no-underline hover:text-[#60a5fa]">Features</a>
            <a href="#about" className="text-white no-underline hover:text-[#60a5fa]">About</a>
            <a href="#contact" className="text-white no-underline hover:text-[#60a5fa]">Contact</a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="bg-[#f3f4f6] py-24 text-center">
        <div className="max-w-7xl mx-auto px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-[#1f2937]">
            Transform Your Teaching with AI
          </h1>
          <p className="text-lg md:text-xl mb-10 text-[#6b7280] max-w-3xl mx-auto">
            Sahayak is your intelligent teaching assistant that helps create personalized learning experiences, grade assignments, and engage students effectively.
          </p>
          <Link 
            to="/signin" 
            className="inline-block px-8 py-4 bg-[#2563eb] text-white text-lg
                       no-underline rounded-lg font-semibold
                       transition-colors hover:bg-[#1e40af]"
          >
            Get Started
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-[#1f2937]">
            Why Choose Sahayak?
          </h2>
          {/* This grid replaces .features-grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
            {/* Feature Card 1 */}
            <div className="p-8 rounded-lg bg-white shadow-lg text-center">
              <h3 className="my-4 text-2xl font-semibold text-[#2563eb]">
                Personalized Learning
              </h3>
              <p className="text-[#6b7280]">
                Adapt to each student's learning style and pace with AI-driven personalization.
              </p>
            </div>
            {/* Feature Card 2 */}
            <div className="p-8 rounded-lg bg-white shadow-lg text-center">
              <h3 className="my-4 text-2xl font-semibold text-[#2563eb]">
                Smart Grading
              </h3>
              <p className="text-[#6b7280]">
                Save time with automated assignment grading and detailed feedback generation.
              </p>
            </div>
            {/* Feature Card 3 */}
            <div className="p-8 rounded-lg bg-white shadow-lg text-center">
              <h3 className="my-4 text-2xl font-semibold text-[#2563eb]">
                Interactive Lessons
              </h3>
              <p className="text-[#6b7280]">
                Create engaging lesson plans and interactive content with AI assistance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1f2937] text-white py-12 text-center">
        <div className="max-w-7xl mx-auto px-8">
          <p>&copy; 2024 Sahayak. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default LandingPage;