import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const LoginForm = ({ onLogin, onShowRegister }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check for Admin credentials
    if (formData.email === 'admin@fedf.com' && formData.password === 'admin123') {
      const adminUser = {
        name: 'Administrator',
        email: 'admin@fedf.com',
        role: 'admin'
      };
      localStorage.setItem('currentWellnessUser', JSON.stringify(adminUser));
      alert('✅ Admin Login successful!');
      onLogin(adminUser);
      navigate('/admin-dashboard', { replace: true });
      return;
    }

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('wellnessUsers') || '[]');

    // Check if user exists
    const user = users.find(u => u.email === formData.email);

    if (!user) {
      alert('❌ No account found with this email address.\n\nPlease register first by clicking "Register here" below!');
      return;
    }

    // Check password
    if (user.password === formData.password) {
      const studentUser = { ...user, role: 'student' };
      localStorage.setItem('currentWellnessUser', JSON.stringify(studentUser));
      alert('✅ Login successful! Welcome back!');
      onLogin(studentUser);
      navigate('/dashboard', { replace: true });
    } else {
      alert('❌ Incorrect password. Please try again!');
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Dynamic Background */}
      {/* Professional Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=2070&auto=format&fit=crop"
          alt="Wellness Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 to-blue-900/80 backdrop-blur-sm"></div>
      </div>

      <div
        className="max-w-md w-full space-y-8 p-10 rounded-3xl shadow-2xl relative z-10 backdrop-filter backdrop-blur-xl bg-white/80 border border-white/50"
      >
        <div>
          <div className="mx-auto h-16 w-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg transform rotate-3 hover:rotate-0 transition-transform duration-300">
            <span className="text-3xl text-white">🏥</span>
          </div>
          <h2 className="mt-6 text-center text-4xl font-extrabold text-gray-900 tracking-tight">
            Welcome Back
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600 font-medium">
            Sign in to access your wellness dashboard
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-gray-700 ml-1">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 ease-in-out shadow-sm"
                placeholder="name@example.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-bold text-gray-700 ml-1">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 ease-in-out shadow-sm"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Sign in
            </button>
          </div>

          <div className="text-center mt-4">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <Link
                to="/register"
                className="font-bold text-purple-600 hover:text-purple-500 transition-colors"
              >
                Register here
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;