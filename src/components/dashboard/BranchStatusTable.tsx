import { BranchStatus } from '@/types';

export default function BranchStatusTable({ data }: { data: BranchStatus[] }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white overflow-x-auto">
      <table className="w-full text-sm min-w-[480px]">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-gray-700">拠点</th>
            <th className="text-center px-4 py-3 font-semibold text-gray-700">合計</th>
            <th className="text-center px-4 py-3 font-semibold text-green-700">有効</th>
            <th className="text-center px-4 py-3 font-semibold text-yellow-700">要確認</th>
            <th className="text-center px-4 py-3 font-semibold text-red-700">期限切れ</th>
            <th className="px-4 py-3 font-semibold text-gray-700">進捗</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {data.map((row) => {
            const validPct = Math.round((row.valid / row.total) * 100);
            const warnPct = Math.round((row.warning / row.total) * 100);
            return (
              <tr key={row.branch} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-900">{row.branch}</td>
                <td className="px-4 py-3 text-center text-gray-700">{row.total}名</td>
                <td className="px-4 py-3 text-center text-green-700 font-semibold">{row.valid}名</td>
                <td className="px-4 py-3 text-center text-yellow-700 font-semibold">{row.warning}名</td>
                <td className="px-4 py-3 text-center text-red-700 font-semibold">{row.expired}名</td>
                <td className="px-4 py-3">
                  <div className="flex h-2 rounded-full overflow-hidden bg-gray-200 min-w-24">
                    <div className="bg-green-500 h-full" style={{ width: `${validPct}%` }} />
                    <div className="bg-yellow-400 h-full" style={{ width: `${warnPct}%` }} />
                    <div className="bg-red-500 h-full flex-1" />
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
