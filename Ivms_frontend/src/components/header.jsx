import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Box, Bell, ChevronDown, LogOut, User, Menu, Moon, Sun } from 'lucide-react';

const Header = ({ isSidebarOpen, onMenuToggle, isDarkMode, onThemeToggle }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Get actual user metadata from session storage
  const role = localStorage.getItem('userRole') || 'Guest';
  const userName = localStorage.getItem('userName') || 'User';
  
  // Create dynamic initials (e.g. "John Doe" -> "JD")
  const avatarInitials = userName
    ? userName.trim().split(/\s+/).map(n => n[0]).join('').toUpperCase().substring(0, 2)
    : '??';

  const handleLogout = async () => {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        const response = await fetch('http://localhost:9090/api/auth/logout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refreshToken })
        });
        if (response.ok) {
          console.log("Logged out successfully from session");
        } else {
          console.warn("Logout request failed on server side", response.status);
        }
      }
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('userRole');
      localStorage.removeItem('userName');
      navigate('/login', { replace: true });
    }
  };

  return (
    <header className="app-header flex items-center justify-between px-6 py-3 bg-white border-b border-gray-100 shadow-sm relative z-50">
      {/* Left Section: Logo and Branding */}
      <div className="app-header-brand flex items-center gap-4">
        <button
          type="button"
          className="app-menu-toggle"
          aria-label={isSidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isSidebarOpen}
          onClick={onMenuToggle}
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-lg shadow-md">
          <Box className="text-white w-6 h-6" />
        </div>
        <div className="flex flex-col">
          <h1 className="app-header-title text-xl font-semibold text-slate-800 leading-tight">
            Cognitive IVMS
          </h1>
          <p className="app-header-subtitle text-xs text-slate-400 font-medium">
            Intelligent Vendor Management
          </p>
        </div>
      </div>

      {/* Right Section: Actions and Profile */}
      <div className="app-header-actions flex items-center gap-6">
        <button
          type="button"
          className="app-theme-toggle"
          onClick={onThemeToggle}
          aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* Notification Bell with Indicator */}
        {/*<div className="relative cursor-pointer text-slate-400 hover:text-slate-600 transition-colors">
          <Bell className="w-6 h-6" />
          <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-blue-500 border-2 border-white rounded-full"></span>
        </div>*/}

        {/* Role Badge */}
        <div className="app-role-badge bg-[#1e3a8a] text-white px-4 py-2 rounded-md text-sm font-medium shadow-sm transition-all duration-300">
          {role}
        </div>

        {/* User Profile Dropdown */}
        <div className="relative">
          <div
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="flex items-center justify-center w-9 h-9 bg-blue-500 text-white rounded-full font-semibold text-sm border-2 border-blue-100 group-hover:border-blue-200 transition-all">
              {avatarInitials}
            </div>
            <ChevronDown className={`w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-transform duration-200 ${isMenuOpen ? 'rotate-180' : ''}`} />
          </div>

          {/* Dropdown Menu */}
          {isMenuOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setIsMenuOpen(false)}
              ></div>
              <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-100 rounded-xl shadow-xl z-20 overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="p-3 border-b border-slate-50">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Signed in as</p>
                  <p className="text-sm font-bold text-slate-800">{role}</p>
                </div>
                <div className="p-1">
                  {/*<button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">
                    <User size={16} /> View Profile
                  </button>*/}
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;