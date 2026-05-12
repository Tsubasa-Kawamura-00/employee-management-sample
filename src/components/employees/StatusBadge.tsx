import { EmployeeStatus } from '@/types';

const styles: Record<EmployeeStatus, string> = {
  valid: 'bg-green-100 text-green-800 border-green-200',
  warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  expired: 'bg-red-100 text-red-800 border-red-200',
};

const labels: Record<EmployeeStatus, string> = {
  valid: '✓ 有効',
  warning: '⚠ 要確認',
  expired: '✕ 期限切れ',
};

export default function StatusBadge({ status }: { status: EmployeeStatus }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}
