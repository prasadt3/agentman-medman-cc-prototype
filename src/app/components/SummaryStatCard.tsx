interface SummaryStatCardProps {
  count: number | string;
  label: string;
  sublabel?: string; // Directive sublabel (e.g., "Review now")
  status?: 'success' | 'warning' | 'error' | 'info' | 'neutral';
  isActive?: boolean;
  onClick?: () => void;
}

export default function SummaryStatCard({
  count,
  label,
  sublabel,
  status = 'neutral',
  isActive = false,
  onClick
}: SummaryStatCardProps) {
  const statusColors = {
    success: 'border-green-200',
    warning: 'border-amber-200',
    error: 'border-red-200',
    info: 'border-blue-200',
    neutral: 'border-slate-200'
  };

  const statusTextColors = {
    success: 'text-green-600',
    warning: 'text-amber-600',
    error: 'text-red-600',
    info: 'text-blue-600',
    neutral: 'text-charcoal-950'
  };

  const activeClass = isActive ? 'ring-2 ring-agentman-500 ring-offset-2' : '';
  const clickableClass = onClick ? 'cursor-pointer hover:shadow-sm transition-shadow' : '';

  return (
    <div
      className={`bg-white p-6 rounded-lg border ${statusColors[status]} ${activeClass} ${clickableClass}`}
      onClick={onClick}
    >
      <p className={`text-2xl font-semibold mb-1 ${statusTextColors[status]}`}>{count}</p>
      <p className="text-sm font-medium text-charcoal-800">{label}</p>
      {sublabel && (
        <p className="text-xs text-charcoal-800 mt-1">{sublabel}</p>
      )}
    </div>
  );
}