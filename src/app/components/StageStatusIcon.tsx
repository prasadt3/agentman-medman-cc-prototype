import { Check, X, Loader2, Circle, Clock } from 'lucide-react';
import { StageStatus } from '@/app/types/medman';

interface StageStatusIconProps {
  status: StageStatus;
  size?: 'sm' | 'md' | 'lg';
}

export function StageStatusIcon({ status, size = 'md' }: StageStatusIconProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const iconSize = sizeClasses[size];

  switch (status) {
    case 'completed':
      return (
        <div className={`${iconSize} rounded-full bg-green-500 flex items-center justify-center`}>
          <Check className="w-3 h-3 text-white" />
        </div>
      );
    case 'failed':
      return (
        <div className={`${iconSize} rounded-full bg-red-500 flex items-center justify-center`}>
          <X className="w-3 h-3 text-white" />
        </div>
      );
    case 'in-progress':
      return (
        <div className={`${iconSize} rounded-full bg-blue-500 flex items-center justify-center`}>
          <Loader2 className="w-3 h-3 text-white animate-spin" />
        </div>
      );
    case 'pending':
      return (
        <div className={`${iconSize} rounded-full bg-amber-500 flex items-center justify-center`}>
          <Clock className="w-3 h-3 text-white" />
        </div>
      );
    case 'not-reached':
    default:
      return (
        <div className={`${iconSize} rounded-full bg-gray-300 flex items-center justify-center`}>
          <Circle className="w-2 h-2 text-gray-500" />
        </div>
      );
  }
}
