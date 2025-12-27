
import React, { useState, useEffect } from 'react';
import { Course, Tutor } from './types';
import { COURSES } from './constants';
import HomeView from './views/HomeView';
import CourseDetailView from './views/CourseDetailView';
import LoginView from './views/LoginView';
import SignUpView from './views/SignUpView';
import PendingApprovalView from './views/PendingApprovalView';
import DashboardView from './views/DashboardView';
import Header from './components/Header';
import Footer from './components/Footer';

type View = 'home' | 'courseDetail' | 'login' | 'signup' | 'pendingApproval' | 'dashboard';

// Mock tutor data for when the user "logs in"
const MOCK_TUTOR: Tutor = {
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    bio: 'With over a decade of experience in the tech industry, I\'m passionate about making complex topics accessible and exciting for everyone.',
    expertise: 'React, TypeScript, UX Design',
};


const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [tutor, setTutor] = useState<Tutor | null>(null);

  const handleSelectCourse = (course: Course) => {
    setSelectedCourse(course);
    setCurrentView('courseDetail');
    window.scrollTo(0, 0);
  };

  const handleGoHome = () => {
    setSelectedCourse(null);
    setCurrentView('home');
    window.scrollTo(0, 0);
  };
  
  const handleLogin = () => {
    setIsLoggedIn(true);
    setTutor(MOCK_TUTOR);
    setCurrentView('dashboard');
    window.scrollTo(0, 0);
  };
  
  const handleLogout = () => {
    setIsLoggedIn(false);
    setTutor(null);
    setCurrentView('home');
    window.scrollTo(0, 0);
  };

  const handleSignUp = () => {
    setCurrentView('pendingApproval');
    window.scrollTo(0, 0);
  }

  const navigate = (view: View) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  }

  useEffect(() => {
    let title = "LearnSphere - Your Online Learning Platform";
    if (currentView === 'courseDetail' && selectedCourse) {
        title = `${selectedCourse.title} | LearnSphere`;
    } else if (currentView === 'login') {
        title = 'Sign In | LearnSphere';
    } else if (currentView === 'dashboard') {
        title = 'Dashboard | LearnSphere';
    } else if (currentView === 'signup') {
        title = 'Become a Tutor | LearnSphere';
    }
    document.title = title;
  }, [currentView, selectedCourse]);


  const renderView = () => {
    switch(currentView) {
        case 'courseDetail':
            return selectedCourse ? <CourseDetailView course={selectedCourse} onBack={handleGoHome} /> : <HomeView courses={COURSES} onSelectCourse={handleSelectCourse} />;
        case 'login':
            return <LoginView onLogin={handleLogin} onNavigateToSignUp={() => navigate('signup')} />;
        case 'signup':
            return <SignUpView onSignUp={handleSignUp} onNavigateToLogin={() => navigate('login')} />;
        case 'pendingApproval':
            return <PendingApprovalView onGoHome={handleGoHome} />;
        case 'dashboard':
            return tutor ? <DashboardView tutor={tutor} /> : <LoginView onLogin={handleLogin} onNavigateToSignUp={() => navigate('signup')} />;
        case 'home':
        default:
            return <HomeView courses={COURSES} onSelectCourse={handleSelectCourse} />;
    }
  }

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800">
      <Header 
        onGoHome={handleGoHome} 
        isLoggedIn={isLoggedIn}
        onNavigateToLogin={() => navigate('login')}
        onNavigateToDashboard={() => navigate('dashboard')}
        onLogout={handleLogout}
      />
      <main className="flex-grow">
        {renderView()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
