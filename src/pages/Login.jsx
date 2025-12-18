import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import AuthLayout from '../components/AuthLayout';
import { FaGoogle, FaFacebookF, FaEnvelope, FaLock } from 'react-icons/fa';

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ 
    email: '', 
    password: '' 
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ✅ SOCIAL LOGIN HANDLER (NEW LOGIC)
//   useEffect(() => {
//     const params = new URLSearchParams(window.location.search);
//     const token = params.get('token');
//     const name = params.get('name');

//     if (token) {
//       localStorage.setItem('userToken', token);
//       if (name) localStorage.setItem('userName', name);
//       navigate('/home'); // 🔥 DIRECT HOME
//     }
//   }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ MANUAL LOGIN (UNCHANGED FLOW)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (formData.password.length < 8) {
      setError("Password is usually 8 characters or more.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('userToken', data.token);
        localStorage.setItem('userName', data.name);
        navigate('/home'); // ✅ Manual login → home
      } else {
        setError(data.message || 'Invalid credentials.');
      }
    } catch {
      setError('Network error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Welcome Back" subtitle="Login to access your dashboard">
      <motion.form onSubmit={handleSubmit} className="space-y-6">

        {error && (
          <div className="p-3 bg-red-600 text-white rounded-xl">{error}</div>
        )}

        <div className="relative">
          <FaEnvelope className="absolute top-3 left-3 text-gray-400" />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            required
            className="w-full p-3 pl-10 bg-white/20 rounded-xl text-white"
          />
        </div>

        <div className="relative">
          <FaLock className="absolute top-3 left-3 text-gray-400" />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            required
            className="w-full p-3 pl-10 bg-white/20 rounded-xl text-white"
          />
        </div>

        <button type="submit" disabled={loading} className="w-full py-3 bg-gradient-to-r from-rich-cyan to-rich-indigo rounded-xl text-white">
          {loading ? 'Logging In...' : 'Login'}
        </button>

        <p className="text-center text-white/70">Or login with</p>

        {/* ✅ SOCIAL LOGIN → DIRECT BACKEND */}
        <div className="flex space-x-4">
          <a href="http://localhost:5000/api/auth/google" className="flex-1 bg-red-600 py-3 rounded-xl text-white text-center">
            <FaGoogle className="inline mr-2" /> Google
          </a>

          <a href="http://localhost:5000/api/auth/facebook" className="flex-1 bg-blue-600 py-3 rounded-xl text-white text-center">
            <FaFacebookF className="inline mr-2" /> Facebook
          </a>
        </div>

        <p className="text-center text-white/70">
          Don’t have an account?
          <Link to="/signup" className="ml-1 text-rich-cyan">Sign Up</Link>
        </p>

      </motion.form>
    </AuthLayout>
  );
};

export default Login;
