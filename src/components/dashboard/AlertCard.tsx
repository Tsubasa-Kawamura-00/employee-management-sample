interface AlertCardProps {
  icon: string;
  label: string;
  count: number;
  description: string;
  severity: 'red' | 'yellow' | 'blue';
}

const severityStyles = {
  red: {
    wrapper: 'bg-white border-red-200',
    badge: 'bg-red-600 text-white',
    icon: 'bg-red-100',
    text: 'text-red-800',
    sub: 'text-red-600',
  },
  yellow: {
    wrapper: 'bg-white border-yellow-200',
    badge: 'bg-yellow-500 text-white',
    icon: 'bg-yellow-100',
    text: 'text-yellow-800',
    sub: 'text-yellow-600',
  },
  blue: {
    wrapper: 'bg-white border-blue-200',
    badge: 'bg-blue-600 text-white',
    icon: 'bg-blue-100',
    text: 'text-blue-800',
    sub: 'text-blue-600',
  },
};

export default function AlertCard({ icon, label, count, description, severity }: AlertCardProps) {
  const s = severityStyles[severity];
  return (
    <div className={`border rounded-xl p-5 ${s.wrapper}`}>
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl ${s.icon}`}>
          {icon}
        </div>
        <span className={`text-3xl font-bold ${s.text}`}>{count}<span className="text-lg font-semibold ml-0.5">名</span></span>
      </div>
      <p className={`font-semibold mt-3 text-sm ${s.text}`}>{label}</p>
      <p className={`text-xs mt-1 ${s.sub}`}>{description}</p>
    </div>
  );
}
