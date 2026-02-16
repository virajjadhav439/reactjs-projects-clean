import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx'; // Import the useAuth hook

const SignUp = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth(); // Get the login function

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      // --- THIS IS THE UPDATED PART ---
      const response = await fetch('http://localhost:3000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role })
      });

      const data = await response.json();

      if (!response.ok) {
        // This will show "Email already in use" from the server
        throw new Error(data.error);
      }

      // --- REAL LOGIN ---
      // Log the user in immediately after they sign up
      // We pass BOTH the user and the token
      login(data.user, data.token);
      navigate('/dashboard'); // Redirect to the dashboard

    } catch (err) {
      console.error('Signup failed:', err.message);
      setError(err.message || 'Failed to create account.');
    }
  };

  return (
    // Hardcoded bg-light: bg-[#f3f4f6]
    <div className="min-h-screen bg-[#f3f4f6] flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        
        <Link to="/" className="block text-center text-3xl font-bold text-[#2563eb] mb-8 no-underline">
          Sahayak
        </Link>
        
        <form onSubmit={handleSignUp}>
          <div className="mb-4">
            <label htmlFor="name" className="block mb-2 font-medium text-[#1f2937]">Full Name</label>
            <input
              type="text" id="name" value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name" required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#60a5fa]"
            />
          </div>
          
          <div className="mb-4">
            <label htmlFor="email" className="block mb-2 font-medium text-[#1f2937]">Email address</label>
            <input
              type="email" id="email" value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email" required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#60a5fa]"
            />
          </div>
          
          <div className="mb-4">
            <label htmlFor="password" className="block mb-2 font-medium text-[#1f2937]">Password</label>
            <input
              type="password" id="password" value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password (min. 6 characters)" required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#60a5fa]"
            />
          </div>
          
          <div className="mb-4">
            <label htmlFor="confirmPassword" className="block mb-2 font-medium text-[#1f2937]">Confirm Password</label>
            <input
              type="password" id="confirmPassword" value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your password" required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#60a5fa]"
            />
          </div>
          
          <div className="mb-6">
            <label className="block mb-2 font-medium text-[#1f2937]">Choose Role</label>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setRole('student')}
                className={`flex-1 py-3 rounded-lg border transition-colors ${role === 'student' ? 'bg-[#2563eb] text-white border-[#2563eb]' : 'bg-white text-[#2563eb] border-gray-300 hover:bg-gray-50'}`}
              >
                Student
              </button>
              <button
                type="button"
                onClick={() => setRole('teacher')}
                className={`flex-1 py-3 rounded-lg border transition-colors ${role === 'teacher' ? 'bg-[#2563eb] text-white border-[#2563eb]' : 'bg-white text-[#2563eb] border-gray-300 hover:bg-gray-50'}`}
              >
                Teacher
              </button>
            </div>
          </div>

          {error && (
            <div className="text-red-500 text-sm text-center mb-4">
              {error}
            </div>
          )}
          
          <button
            type="submit"
            className="w-full py-3 bg-[#2563eb] text-white rounded-lg font-semibold transition-colors duration-300 hover:bg-[#1e40af]"
          >
            Sign Up
          </button>
        </form>
        
        <div className="text-center mt-6">
          <p className="text-[#6b7280]">
            Already have an account?{' '}
            <Link to="/signin" className="text-[#2563eb] font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;