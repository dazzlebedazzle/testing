import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: LucideIcon;
  iconColor?: string;
}

export default function StatCard({
  title,
  value,
  change,
  changeType = 'neutral',
  icon: Icon,
  iconColor = 'text-indigo-600',
}: StatCardProps) {
  const changeColor =
    changeType === 'positive'
      ? 'text-emerald-600'
      : changeType === 'negative'
      ? 'text-red-600'
      : 'text-slate-800';

  const iconBgColor = iconColor.includes('red')
    ? 'bg-red-50 text-red-600'
    : iconColor.includes('green') || iconColor.includes('emerald')
    ? 'bg-emerald-50 text-emerald-600'
    : iconColor.includes('blue') || iconColor.includes('indigo')
    ? 'bg-indigo-50 text-indigo-600'
    : iconColor.includes('orange') || iconColor.includes('amber')
    ? 'bg-amber-50 text-amber-600'
    : iconColor.includes('purple')
    ? 'bg-purple-50 text-purple-600'
    : iconColor.includes('teal') || iconColor.includes('cyan')
    ? 'bg-teal-50 text-teal-600'
    : 'bg-slate-50 text-slate-800';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 hover:shadow-md hover:border-indigo-300 transition-all duration-200 p-6 group">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-800 mb-2">{title}</p>
          <p className="text-3xl font-bold text-slate-900 mb-1">{value}</p>
          {change && (
            <p className={`text-sm font-medium ${changeColor} flex items-center gap-1`}>
              {changeType === 'positive' && '↑'}
              {changeType === 'negative' && '↓'}
              {change}
            </p>
          )}
        </div>
        <div className={`p-3 rounded-lg ${iconBgColor} shadow-sm group-hover:scale-110 transition-transform duration-200`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  );
}

