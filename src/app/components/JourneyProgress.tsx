import { JourneyStage } from '@/types';
import { Check, X, Loader2, Circle } from 'lucide-react';

interface JourneyProgressProps {
  stages: JourneyStage[];
  variant?: 'full' | 'compact';
}

export default function JourneyProgress({ stages, variant = 'full' }: JourneyProgressProps) {
  const getStageIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <Check className="w-5 h-5 text-medical-success" />;
      case 'failed':
        return <X className="w-5 h-5 text-medical-error" />;
      case 'in-progress':
        return <Loader2 className="w-5 h-5 text-agentman-500 animate-spin" />;
      case 'pending':
        return <Circle className="w-5 h-5 text-agentman-500 fill-agentman-500" />;
      default:
        return <Circle className="w-5 h-5 text-slate-300" />;
    }
  };

  const getStageColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'border-medical-success bg-white';
      case 'failed':
        return 'border-medical-error bg-white';
      case 'in-progress':
        return 'border-agentman-500 bg-white';
      case 'pending':
        return 'border-agentman-500 bg-white';
      default:
        return 'border-slate-300 bg-white';
    }
  };

  const getLineColor = (currentStatus: string, nextStatus: string) => {
    if (currentStatus === 'completed' && (nextStatus === 'completed' || nextStatus === 'failed' || nextStatus === 'in-progress')) {
      return 'bg-gray-300';
    }
    return 'bg-gray-200';
  };

  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-2 text-sm">
        {stages.map((stage, index) => (
          <div key={stage.id} className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {getStageIcon(stage.status)}
              <span className={stage.status === 'failed' ? 'text-medical-error' : 'text-charcoal-800'}>
                {stage.name}
              </span>
            </div>
            {index < stages.length - 1 && <span className="text-slate-400">→</span>}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="py-6">
      <div className="flex items-start justify-between relative">
        {/* Connection lines */}
        <div className="absolute top-6 left-0 right-0 flex items-center px-8">
          {stages.slice(0, -1).map((stage, index) => (
            <div
              key={`line-${stage.id}`}
              className={`flex-1 h-0.5 ${getLineColor(stage.status, stages[index + 1].status)}`}
            />
          ))}
        </div>

        {/* Stages */}
        {stages.map((stage) => (
          <div key={stage.id} className="flex flex-col items-center flex-1 relative z-10">
            <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center ${getStageColor(stage.status)}`}>
              {getStageIcon(stage.status)}
            </div>
            <div className="mt-2 text-center">
              <div className="font-medium text-sm text-charcoal-950">{stage.name}</div>
              {stage.timestamp && (
                <div className="text-xs text-charcoal-800 mt-1">
                  {stage.timestamp.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  <br />
                  {stage.timestamp.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                </div>
              )}
              {stage.status === 'failed' && stage.error && (
                <div className="mt-2 text-xs text-medical-error font-medium">{stage.error}</div>
              )}
              {stage.details && (
                <div className="mt-1 text-xs text-charcoal-800">{stage.details}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
