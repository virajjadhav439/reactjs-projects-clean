import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx'; // Import the useAuth hook

const SignIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth(); // Get the login function from context

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError('');

    try {
      // --- THIS IS THE UPDATED PART ---
      const response = await fetch('http://localhost:3000/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      const data = await response.json();

      if (!response.ok) {
        // This will show "Invalid credentials" from the server
        throw new Error(data.error); 
      }
      
      // --- REAL LOGIN ---
      // We now pass BOTH the user and the token
      login(data.user, data.token); 
      navigate('/dashboard'); // Redirect to the dashboard

    } catch (err) {
      console.error('Signin failed:', err.message);
      setError(err.message || 'Failed to sign in. Please check your credentials.');
    }
  };

  return (
    // Hardcoded bg-light: bg-[#f3f4f6]
    <div className="min-h-screen bg-[#f3f4f6] flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        
        <Link to="/" className="block text-center text-3xl font-bold text-[#2563eb] mb-8 no-underline">
          Sahayak
        </Link>
        
        <form onSubmit={handleSignIn}>
          <div className="mb-6">
            <label htmlFor="email" className="block mb-2 font-medium text-[#1f2937]">
              Email address
            </label>
            <input
              type="email" id="email" value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email" required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#60a5fa]"
            />
          </div>
          
          <div className="mb-6">
            <label htmlFor="password" className="block mb-2 font-medium text-[#1f2937]">
              Password
            </label>
            <input
              type="password" id="password" value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password" required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#60a5fa]"
            />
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
            Sign In
          </button>
        </form>
        
        <div className="text-center mt-6">
          <p className="text-[#6b7280]">
            Don't have an account?{' '}
            <Link to="/signup" className="text-[#2563eb] font-medium hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;