
import React from 'react';

interface HeaderProps {
    onGoHome: () => void;
    isLoggedIn: boolean;
    onNavigateToLogin: () => void;
    onNavigateToDashboard: () => void;
    onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onGoHome, isLoggedIn, onNavigateToLogin, onNavigateToDashboard, onLogout }) => {
  return (
    <header className="bg-white/80 backdrop-blur-lg sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div 
            className="flex items-center space-x-3 cursor-pointer"
            onClick={onGoHome}
            >
            <svg className="h-8 w-8 text-sky-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
            </svg>
            <span className="text-2xl font-bold text-slate-800 tracking-tight">LearnSphere</span>
          </div>
          <nav className="flex items-center space-x-4">
             <button onClick={onGoHome} className="text-slate-600 hover:text-sky-500 transition-colors duration-200 font-medium">Courses</button>
             <a href="#" className="text-slate-600 hover:text-sky-500 transition-colors duration-200 font-medium">About</a>
             {isLoggedIn ? (
                <>
                    <button onClick={onNavigateToDashboard} className="text-slate-600 hover:text-sky-500 transition-colors duration-200 font-medium">Dashboard</button>
                    <button onClick={onLogout} className="bg-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-300 transition-all duration-200">Log Out</button>
                </>
             ) : (
                <button onClick={onNavigateToLogin} className="bg-sky-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-sky-600 transition-all duration-200 shadow-sm hover:shadow-md">Sign In</button>
             )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
