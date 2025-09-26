import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: 'up' | 'down' | 'neutral';
  color?: 'positive' | 'negative' | 'neutral';
  icon?: React.ReactNode;
  tooltip?: string;
}

const MetricCard = ({
  title,
  value,
  subtitle,
  trend,
  color = 'neutral',
  icon,
  tooltip,
}: MetricCardProps) => {
  const getValueColor = () => {
    switch (color) {
      case 'positive':
        return 'positive-value';
      case 'negative':
        return 'negative-value';
      default:
        return 'neutral-value';
    }
  };

  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className='w-4 h-4 text-success-600' />;
      case 'down':
        return <TrendingDown className='w-4 h-4 text-danger-600' />;
      default:
        return <Minus className='w-4 h-4 text-gray-500' />;
    }
  };

  return (
    <div className='metric-card group' title={tooltip}>
      <div className='flex items-start justify-between'>
        <div className='flex-1'>
          <p className='metric-label'>{title}</p>
          <div className='flex items-center gap-2'>
            <span className={`metric-value ${getValueColor()}`}>{value}</span>
            {trend && getTrendIcon()}
          </div>
          {subtitle && <p className='text-xs text-gray-500 mt-1'>{subtitle}</p>}
        </div>
        {icon && (
          <div className='text-gray-400 group-hover:text-gray-600 transition-colors'>
            {icon}
          </div>
        )}
      </div>
    </div>
  );
};

export default MetricCard;
