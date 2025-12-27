
import React from 'react';
import Button from '../components/Button';
import InputField from '../components/InputField';

interface SignUpViewProps {
  onSignUp: () => void;
  onNavigateToLogin: () => void;
}

const SignUpView: React.FC<SignUpViewProps> = ({ onSignUp, onNavigateToLogin }) => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, you'd collect form data and send to a server
        onSignUp();
    };

  return (
    <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl w-full space-y-8 bg-white p-10 rounded-xl shadow-lg">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">
            Become a LearnSphere Tutor
          </h2>
          <p className="mt-2 text-center text-sm text-slate-600">
            Fill out the application below. All accounts are manually reviewed for quality.
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField id="fullName" name="fullName" type="text" label="Full Name" required placeholder="Jane Doe" />
            <InputField id="email" name="email" type="email" label="Email Address" required placeholder="jane.doe@example.com" />
          </div>
          <InputField id="password" name="password" type="password" label="Password" required placeholder="Create a strong password" />
          <InputField id="expertise" name="expertise" type="text" label="Areas of Expertise" required placeholder="e.g., React, UX Design, Python" />
          <InputField id="portfolio" name="portfolio" type="url" label="Portfolio or LinkedIn URL (Optional)" placeholder="https://..." />
          <InputField id="bio" name="bio" as="textarea" label="Professional Bio" required placeholder="Tell us about your teaching experience and professional background." rows={4} />
          
          <div>
            <Button type="submit" variant="primary" className="w-full">
              Submit Application
            </Button>
          </div>
        </form>
        <p className="mt-2 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <button onClick={onNavigateToLogin} className="font-medium text-sky-600 hover:text-sky-500">
            Sign in instead
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignUpView;
