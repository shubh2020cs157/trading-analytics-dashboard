import { useQuery } from '@tanstack/react-query';
import { analyticsApi } from '../services/api';
import { AnalyticsData } from '../types/analytics';

export const useAnalytics = () => {
  return useQuery<AnalyticsData, Error>({
    queryKey: ['analytics'],
    queryFn: analyticsApi.getAnalytics,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (renamed from cacheTime in newer versions)
    refetchOnWindowFocus: false,
    retry: 3,
    retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};
