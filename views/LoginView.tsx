
import React from 'react';
import Button from '../components/Button';
import InputField from '../components/InputField';

interface LoginViewProps {
  onLogin: () => void;
  onNavigateToSignUp: () => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin, onNavigateToSignUp }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd validate credentials here
    onLogin();
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">
            Sign in to your account
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <InputField id="email" name="email" type="email" label="Email address" required placeholder="email@example.com" />
          <InputField id="password" name="password" type="password" label="Password" required placeholder="********" />

          <div className="flex items-center justify-between">
            <div className="text-sm">
              <a href="#" className="font-medium text-sky-600 hover:text-sky-500">
                Forgot your password?
              </a>
            </div>
          </div>

          <div>
            <Button type="submit" variant="primary" className="w-full">
              Sign in
            </Button>
          </div>
        </form>
        <p className="mt-2 text-center text-sm text-slate-600">
          Or{' '}
          <button onClick={onNavigateToSignUp} className="font-medium text-sky-600 hover:text-sky-500">
            create a new tutor account
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginView;
