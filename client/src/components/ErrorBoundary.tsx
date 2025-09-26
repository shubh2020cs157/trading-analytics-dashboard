import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorBoundaryProps {
  error: Error | null;
  retry?: () => void;
}

const ErrorBoundary = ({ error, retry }: ErrorBoundaryProps) => {
  return (
    <div className='min-h-screen bg-gray-50 flex items-center justify-center'>
      <div className='text-center max-w-md mx-auto px-4'>
        <AlertCircle className='w-12 h-12 text-danger-500 mx-auto mb-4' />
        <h2 className='text-xl font-semibold text-gray-900 mb-2'>
          Something went wrong
        </h2>
        <p className='text-gray-600 mb-6'>
          {error?.message || 'Failed to load analytics data. Please try again.'}
        </p>
        {retry && (
          <button
            onClick={retry}
            className='inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors'
          >
            <RefreshCw className='w-4 h-4 mr-2' />
            Try Again
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorBoundary;
