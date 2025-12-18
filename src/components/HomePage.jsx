// src/components/HomePage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSignOutAlt, FaUserCircle } from 'react-icons/fa'; 

const HomePage = () => {
    const navigate = useNavigate();
    const userName = localStorage.getItem('userName') || 'User';

    const handleLogout = () => {
        localStorage.removeItem('userToken');
        localStorage.removeItem('userName');
        navigate('/login');
    };

    return (
        <div className="flex flex-col justify-center items-center min-h-screen p-4
                        bg-gradient-to-br from-rich-purple to-rich-indigo text-white">

            {/* Content Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-10 
                            shadow-2xl border border-white/20 text-center">
                
                <FaUserCircle className="text-rich-cyan text-6xl mx-auto mb-4" />
                
                <h1 className="text-5xl font-extrabold mb-2 tracking-wide">
                    Welcome, {userName}!
                </h1>
                
                <p className="text-lg mb-10 text-gray-200">
                    Your session is active and protected by JWT.
                </p>
                
                {/* Logout Button */}
                <button 
                    onClick={handleLogout} 
                    className="flex items-center mx-auto px-6 py-3 font-bold 
                               bg-red-600 rounded-full shadow-lg 
                               hover:bg-red-700 transition-all duration-300 transform hover:scale-105"
                >
                    <FaSignOutAlt className="mr-2" />
                    Secure Logout
                </button>
            </div>
        </div>
    );
};

export default HomePage;