import { Router, Request, Response } from 'express';
import { generateAnalyticsData } from '../utils/mockData';
import { ApiResponse, AnalyticsData } from '../types/analytics';

const router = Router();

// GET /analytics - Returns trading performance metrics
router.get('/', async (req: Request, res: Response) => {
  try {
    // Simulate some processing time
    await new Promise(resolve => setTimeout(resolve, 100));

    const analyticsData = generateAnalyticsData();

    const response: ApiResponse<AnalyticsData> = {
      success: true,
      data: analyticsData,
      message: 'Analytics data retrieved successfully',
    };

    res.json(response);
  } catch (error) {
    console.error('Error generating analytics data:', error);

    const errorResponse: ApiResponse<null> = {
      success: false,
      data: null,
      message: 'Failed to retrieve analytics data',
    };

    res.status(500).json(errorResponse);
  }
});

export default router;
