import React, { Suspense, useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Header from './header';
import Sidebar from './SideBAr';
import { getPageTitle } from '../config/pageTitles';


let hasRotated = false;

const MainLayout = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(
    () => localStorage.getItem('ivms-theme') === 'dark'
  );

  useEffect(() => {
    document.title = getPageTitle(pathname);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.dataset.theme = isDarkMode ? 'dark' : 'light';
    localStorage.setItem('ivms-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    // Prevent React 18 Strict Mode from double-firing the one-time refresh token
    if (hasRotated) return;
    
    // If we just logged in, skip the refresh on mount to avoid race conditions
    if (sessionStorage.getItem('justLoggedIn') === 'true') {
      sessionStorage.removeItem('justLoggedIn');
      hasRotated = true; // Mark as done for this session life
      return;
    }

    hasRotated = true;

    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) return;

    const rotateToken = async () => {
      try {
        const response = await fetch('http://localhost:9090/api/auth/refresh', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refreshToken })
        });
        
        if (response.ok) {
          const data = await response.json();
          localStorage.setItem('accessToken', data.accessToken);
          localStorage.setItem('refreshToken', data.refreshToken);
          console.log("Token rotation successful for current session.");
        } else {
          const errorText = await response.text();
          console.warn("Security Rotation Note:", errorText || "Token is currently active.");
          // We REMOVED the navigate('/login') here. 
          // This ensures you stay on the page even if a refresh attempt fails.
        }
      } catch (err) {
        console.error('Failed to refresh token:', err);
      }
    };
    
    rotateToken();
  }, [navigate]);

  return (
    <div className="app-layout flex flex-col min-h-screen bg-slate-50/50">
      {/* Fixed Header at the top */}
      <Header
        isSidebarOpen={isSidebarOpen}
        onMenuToggle={() => setIsSidebarOpen((open) => !open)}
        isDarkMode={isDarkMode}
        onThemeToggle={() => setIsDarkMode((enabled) => !enabled)}
      />
      
      <div className="app-layout-body flex flex-1">
        {/* Sidebar sticks to the left */}
        <Sidebar isOpen={isSidebarOpen} onNavigate={() => setIsSidebarOpen(false)} />
        {isSidebarOpen && (
          <button
            type="button"
            className="app-sidebar-backdrop"
            aria-label="Close navigation menu"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
        
        {/* Main Content Area */}
        <main className="app-main flex-1 min-w-0 p-6 lg:p-10 overflow-y-auto">
          <div className="app-main-content max-w-7xl mx-auto">
            <Suspense fallback={<div className="flex min-h-48 items-center justify-center text-sm text-slate-500" role="status">Loading page...</div>}>
              <Outlet />
            </Suspense>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;