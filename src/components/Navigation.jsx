import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = ({ currentUser, onLogout }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full transition-all duration-300" style={{ background: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.3)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <span className="text-3xl transform group-hover:scale-110 transition-transform duration-200">🏥</span>
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500">
                WellnessHub
              </span>
            </Link>
          </div>

          {currentUser && (
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-6">
                {currentUser.role === 'admin' ? (
                  <Link
                    to="/admin-dashboard"
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${isActive('/admin-dashboard')
                      ? 'bg-purple-100 text-purple-700 shadow-sm'
                      : 'text-gray-600 hover:bg-purple-50 hover:text-purple-600'
                      }`}
                  >
                    Admin Dashboard
                  </Link>
                ) : (
                  <Link
                    to="/dashboard"
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${isActive('/dashboard')
                      ? 'bg-purple-100 text-purple-700 shadow-sm'
                      : 'text-gray-600 hover:bg-purple-50 hover:text-purple-600'
                      }`}
                  >
                    Dashboard
                  </Link>
                )}
                <Link
                  to="/about"
                  className="text-gray-600 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  About
                </Link>
                <Link
                  to="/contact"
                  className="text-gray-600 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Contact
                </Link>
              </div>
            </div>
          )}

          <div className="hidden md:block">
            {currentUser ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700 font-medium">
                  Hi, <span className="text-purple-600">{currentUser.name}</span>
                </span>
                <button
                  onClick={onLogout}
                  className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-5 py-2 rounded-full text-sm font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex space-x-4">
                <Link to="/login" className="text-gray-600 hover:text-purple-600 font-medium px-4 py-2">
                  Login
                </Link>
                <Link to="/register" className="bg-purple-600 text-white px-5 py-2 rounded-full font-medium shadow-md hover:bg-purple-700 transition-colors">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;