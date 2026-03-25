import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import About from '../pages/About';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Default to about page as per the current task */}
      <Route path="/" element={<Navigate to="/about" replace />} />
      <Route path="/about" element={<About />} />
      
      {/* Fallback */}
      <Route path="*" element={<div className="flex items-center justify-center h-screen text-2xl font-bold">404 - Page Not Found</div>} />
    </Routes>
  );
};

export default AppRoutes;
