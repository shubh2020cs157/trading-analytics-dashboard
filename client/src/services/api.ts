import axios from 'axios';
import { AnalyticsData, ApiResponse } from '../types/analytics';

const API_BASE_URL =
  process.env.REACT_APP_API_URL || 'http://localhost:4001/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  config => {
    console.log(
      `Making ${config.method?.toUpperCase()} request to ${config.url}`
    );
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  response => {
    return response;
  },
  error => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const analyticsApi = {
  getAnalytics: async (): Promise<AnalyticsData> => {
    const response =
      await apiClient.get<ApiResponse<AnalyticsData>>('/analytics');

    if (!response.data.success) {
      throw new Error(
        response.data.message || 'Failed to fetch analytics data'
      );
    }

    return response.data.data;
  },
};

export default apiClient;
