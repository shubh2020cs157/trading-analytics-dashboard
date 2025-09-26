import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAnalytics } from './hooks/useAnalytics';
import Dashboard from './components/Dashboard';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorBoundary from './components/ErrorBoundary';
import './index.css';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3,
      retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000),
      gcTime: 10 * 60 * 1000, // 10 minutes
    },
  },
});

const AppContent = () => {
  const { data, isLoading, error, refetch } = useAnalytics();

  const handleRetry = () => {
    if (refetch) {
      refetch();
    }
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorBoundary error={error} retry={handleRetry} />;
  }

  if (!data) {
    return (
      <ErrorBoundary
        error={new Error('No data available')}
        retry={handleRetry}
      />
    );
  }

  // Additional safety check to ensure data is properly structured
  if (typeof data !== 'object') {
    return (
      <ErrorBoundary
        error={new Error('Invalid data format received')}
        retry={handleRetry}
      />
    );
  }

  return <Dashboard data={data} />;
};

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <div className='App'>
        <AppContent />
      </div>
    </QueryClientProvider>
  );
};

export default App;
