
import React from 'react';
import Button from '../components/Button';

interface PendingApprovalViewProps {
    onGoHome: () => void;
}

const PendingApprovalView: React.FC<PendingApprovalViewProps> = ({ onGoHome }) => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center text-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <svg className="mx-auto h-12 w-12 text-sky-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 10.5h.01M12 6.75h.01M12 14.25h.01M5.25 4.5h13.5c.828 0 1.5.672 1.5 1.5v13.5c0 .828-.672 1.5-1.5 1.5H5.25c-.828 0-1.5-.672-1.5-1.5V6c0-.828.672-1.5 1.5-1.5Zm13.5 3H5.25" />
        </svg>

        <h2 className="mt-6 text-3xl font-extrabold text-slate-900">
          Application Received!
        </h2>
        <p className="text-slate-600">
          Thank you for applying to become a tutor at LearnSphere. Your application is now under review. We'll notify you by email once a decision has been made. This usually takes 2-3 business days.
        </p>
        <div>
          <Button onClick={onGoHome} variant="primary">
            Back to Homepage
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PendingApprovalView;
