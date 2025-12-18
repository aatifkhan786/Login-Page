import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import AuthLayout from '../components/AuthLayout';
import { FaGoogle, FaFacebookF, FaEnvelope, FaLock, FaUser } from 'react-icons/fa';

// Helper function for advanced password validation (Strong requirements)
const validatePassword = (password) => {
    if (password.length < 8) {
        return "Password must be at least 8 characters long.";
    }
    if (!/[A-Z]/.test(password)) {
        return "Password must contain at least one capital letter.";
    }
    if (!/[a-z]/.test(password)) {
        return "Password must contain at least one lowercase letter.";
    }
    if (!/[0-9]/.test(password)) {
        return "Password must contain at least one number.";
    }
    if (!/[!@#$%^&*]/.test(password)) {
        return "Password must contain at least one special character (!@#$%^&*).";
    }
    return null; 
};


const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    password: '' 
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // 1. Frontend Validation Check
    const passwordError = validatePassword(formData.password);
    if (passwordError) {
        setError(passwordError);
        setLoading(false);
        return; 
    }

    // --- ACTUAL API CALL: Signup ---
    try {
        const response = await fetch('http://localhost:5000/api/auth/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData),
        });

        const data = await response.json();
        
        if (response.ok) {
            alert('Signup Successful! Redirecting to Login.');
            // Manual flow: Redirect to login page after successful registration
            navigate('/login'); 
        } else {
            setError(data.message || 'Signup failed. Please try a different email.');
        }
        
    } catch (apiError) {
        console.error("API Error:", apiError);
        setError('Network error. Check backend server connection (Port 5000).');
    } finally {
        setLoading(false);
    }
  };

  const inputVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <AuthLayout title="Create Account" subtitle="Join us and unlock the magic">
      
      <motion.form 
        onSubmit={handleSubmit}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        
        {/* Error Display (Rich Styling) */}
        {error && (
            <div className="p-3 bg-red-600/90 text-white rounded-xl text-sm font-semibold animate-pulse">
                {error}
            </div>
        )}

        {/* Name Input */}
        <motion.div variants={inputVariants} className="relative">
          <FaUser className="absolute top-3 left-3 text-gray-400" />
          <input
            type="text"
            name="name" 
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full p-3 pl-10 bg-white/20 rounded-xl text-white placeholder-gray-300 
                       focus:outline-none focus:ring-2 focus:ring-rich-cyan transition duration-300
                       border border-transparent focus:border-rich-cyan"
            required
          />
        </motion.div>

        {/* Email Input */}
        <motion.div variants={inputVariants} className="relative">
          <FaEnvelope className="absolute top-3 left-3 text-gray-400" />
          <input
            type="email"
            name="email" 
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="w-full p-3 pl-10 bg-white/20 rounded-xl text-white placeholder-gray-300 
                       focus:outline-none focus:ring-2 focus:ring-rich-cyan transition duration-300"
            required
          />
        </motion.div>

        {/* Password Input */}
        <motion.div variants={inputVariants} className="relative">
          <FaLock className="absolute top-3 left-3 text-gray-400" />
          <input
            type="password"
            name="password" 
            value={formData.password}
            onChange={handleChange}
            placeholder="Password (8+ Chars, Upper, Lower, Num, Symbol)" 
            className="w-full p-3 pl-10 bg-white/20 rounded-xl text-white placeholder-gray-300 
                       focus:outline-none focus:ring-2 focus:ring-rich-cyan transition duration-300"
            required
          />
        </motion.div>

        {/* Validation Hint (For better UX) */}
        <motion.p variants={inputVariants} className="text-xs text-white/70">
            *Password requires 8+ chars, Upper/Lower case, Number, and Symbol.
        </motion.p>


        {/* Signup Button (Loading State) */}
        <motion.button
          type="submit"
          variants={inputVariants}
          disabled={loading} 
          className={`w-full py-3 mt-4 text-white font-bold text-lg rounded-xl 
                     bg-gradient-to-r from-rich-cyan to-rich-indigo 
                     transition-all duration-500 shadow-lg shadow-black/30 transform
                     ${loading ? 'opacity-60 cursor-not-allowed' : 'hover:from-rich-indigo hover:to-rich-purple hover:shadow-black/60 hover:scale-[1.02]'}`}
        >
          {loading ? 'Processing...' : 'Sign Up Now'}
        </motion.button>
        
        {/* Divider */}
        <motion.p variants={inputVariants} className="text-center text-white/70 text-sm mt-4">
          Or sign up with
        </motion.p>

        {/* Social Login Buttons (Updated to motion.a for proper linking) */}
        <motion.div variants={inputVariants} className="flex space-x-4 mt-4">
          
          <motion.a 
             href="http://localhost:5000/api/auth/google" 
             whileHover={{ scale: 1.05, boxShadow: "0px 0px 15px rgba(234, 46, 73, 0.7)" }} 
             whileTap={{ scale: 0.95 }}
             className="flex-1 flex items-center justify-center py-3 rounded-xl 
                             bg-red-600 hover:bg-red-700 transition duration-300 text-white 
                             shadow-md hover:shadow-lg focus:outline-none"
          >
            <FaGoogle className="mr-2" /> Google
          </motion.a>
          
          <motion.a 
             href="http://localhost:5000/api/auth/facebook" 
             whileHover={{ scale: 1.05, boxShadow: "0px 0px 15px rgba(24, 119, 242, 0.7)" }}
             whileTap={{ scale: 0.95 }}
             className="flex-1 flex items-center justify-center py-3 rounded-xl 
                             bg-blue-600 hover:bg-blue-700 transition duration-300 text-white 
                             shadow-md hover:shadow-lg focus:outline-none"
          >
            <FaFacebookF className="mr-2" /> Facebook
          </motion.a>
        </motion.div>
        
        {/* Login Link */}
        <motion.p variants={inputVariants} className="text-center text-white/70 mt-6">
          Already have an account? 
          <Link to="/login" className="text-rich-cyan hover:text-white font-semibold ml-1 transition duration-200">
            Login
          </Link>
        </motion.p>
      </motion.form>
    </AuthLayout>
  );
};

export default Signup;