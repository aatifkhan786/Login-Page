// src/components/AuthLayout.jsx (Enhanced)
import React from 'react';

const AuthLayout = ({ children, title, subtitle }) => {
  // Floating Circle Component (Tailwind CSS animation required for this)
  const FloatingCircle = ({ delay, size, position, color }) => (
    <div 
      className={`absolute ${position} ${size} rounded-full opacity-30 animate-pulse`} 
      style={{ 
        backgroundColor: color, 
        animationDuration: `${Math.random() * 5 + 7}s`, // 7s to 12s duration
        animationDelay: `${delay}s`,
      }}
    />
  );

  return (
    // Background gradient remains the same
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4 
                    bg-gradient-to-br from-rich-purple to-rich-indigo transition-all duration-700">

      {/* ------------------ FLOATING ANIMATION ELEMENTS ------------------ */}
      <FloatingCircle delay={0} size="h-40 w-40" position="top-10 left-1/4" color="white" />
      <FloatingCircle delay={2} size="h-24 w-24" position="bottom-20 right-1/3" color="#06B6D4" /> {/* rich-cyan */}
      <FloatingCircle delay={4} size="h-60 w-60" position="top-1/3 right-10" color="white" />
      <FloatingCircle delay={1} size="h-32 w-32" position="bottom-10 left-10" color="#5B21B6" /> {/* rich-indigo */}
      
      {/* ------------------ CENTRAL CARD ------------------ */}
      <div className="z-10 w-full max-w-md bg-white/10 backdrop-blur-lg 
                      rounded-3xl shadow-[0_35px_60px_-15px_rgba(0,0,0,0.5)] p-8 
                      border border-white/20 transform transition-all hover:scale-[1.01]">
        
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-white mb-2 tracking-wide">
            {title}
          </h1>
          <p className="text-rich-cyan text-lg font-light">
            {subtitle}
          </p>
        </div>

        {/* Form Content */}
        {children}

      </div>
    </div>
  );
};

export default AuthLayout;

// Note: For 'animate-pulse' to work continuously, you might need to ensure 
// your tailwind config extends animations, or use 'animate-spin' if pulse is too basic. 
// For better floating effect, you might define a custom keyframe animation in index.css.