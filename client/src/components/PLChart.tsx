import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { AnalyticsData } from '../types/analytics';

interface PLChartProps {
  data: AnalyticsData;
}

const PLChart = ({ data }: PLChartProps) => {
  // Generate mock P&L curve data based on the analytics
  const generatePLCurve = () => {
    const points = [];
    let runningPnL = 0;
    const volatility = Math.abs(data.averageReturn || 0) * 0.5; // Simulate volatility

    for (let i = 0; i < 30; i++) {
      // Add some randomness to simulate realistic P&L curve
      const randomChange = (Math.random() - 0.5) * volatility * 2;
      runningPnL += randomChange;

      points.push({
        day: i + 1,
        pnl: Math.round(runningPnL * 100) / 100,
        cumulative: Math.round(runningPnL * 100) / 100,
      });
    }

    return points;
  };

  const plData = generatePLCurve();

  const CustomTooltip = ({
    active,
    payload,
    label,
  }: {
    active?: boolean;
    payload?: Array<{ value: number; dataKey: string }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className='bg-white p-3 border border-gray-200 rounded-lg shadow-lg'>
          <p className='font-medium'>Day {label}</p>
          <p className='text-sm'>
            <span className='text-gray-600'>P&L: </span>
            <span
              className={
                payload[0].value >= 0 ? 'text-success-600' : 'text-danger-600'
              }
            >
              ${payload[0].value.toFixed(2)}
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className='bg-white rounded-lg shadow-sm border border-gray-200 p-6'>
      <h3 className='text-lg font-semibold text-gray-900 mb-4'>
        P&L Curve (30 Days)
      </h3>
      <div className='h-64'>
        <ResponsiveContainer width='100%' height='100%'>
          <LineChart data={plData}>
            <CartesianGrid strokeDasharray='3 3' stroke='#f0f0f0' />
            <XAxis dataKey='day' stroke='#6b7280' fontSize={12} />
            <YAxis
              stroke='#6b7280'
              fontSize={12}
              tickFormatter={value => `$${value}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type='monotone'
              dataKey='pnl'
              stroke='#0ea5e9'
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: '#0ea5e9' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PLChart;
