'use client';

import Link from 'next/link';
import Header from '@/components/layout/Header';
import AlertCard from '@/components/dashboard/AlertCard';
import BranchStatusTable from '@/components/dashboard/BranchStatusTable';
import { getAlertSummary, getBranchStatuses, mockEmployees } from '@/data/mockData';

const TODAY = new Date('2026-05-13');

const daysUntil = (dateStr: string) => {
  const d = new Date(dateStr);
  return Math.ceil((d.getTime() - TODAY.getTime()) / (1000 * 60 * 60 * 24));
};

export default function DashboardPage() {
  const alerts = getAlertSummary();
  const branchStatuses = getBranchStatuses();

  // 免許期限30日以内（未切れ）
  const licenseWarningList = mockEmployees.filter((e) => {
    const days = daysUntil(e.license.expiryDate);
    return days >= 0 && days <= 30;
  });

  // 保険期限切れ
  const insuranceExpiredList = mockEmployees.filter((e) => daysUntil(e.insurance.expiryDate) < 0);

  // 適性診断未受診
  const aptitudeNotDoneList = mockEmployees.filter((e) => e.aptitudeTest === null);

  return (
    <div>
      <Header title="ダッシュボード" subtitle="コンプライアンスリスクの一覧" />
      <div className="p-4 md:p-6 space-y-4 md:space-y-6">

        {/* Alert cards */}
        <section>
          <h2 className="text-sm font-semibold text-white uppercase tracking-wide mb-3">要対応アラート</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <AlertCard
              icon="🪪"
              label="免許期限切れまで30日以内"
              count={alerts.licenseExpiringSoon}
              description="至急更新手続きが必要です"
              severity="yellow"
            />
            <AlertCard
              icon="🛡️"
              label="任意保険 期限切れ"
              count={alerts.insuranceExpired}
              description="運行前に更新が必要です"
              severity="red"
            />
            <AlertCard
              icon="📋"
              label="適性診断 未受診"
              count={alerts.aptitudeNotDone}
              description="法令上の受診義務があります"
              severity="red"
            />
          </div>
        </section>

        {/* Branch status */}
        <section>
          <h2 className="text-sm font-semibold text-white uppercase tracking-wide mb-3">拠点別ステータス</h2>
          <BranchStatusTable data={branchStatuses} />
        </section>

        {/* Detail lists */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* License warning */}
          <section className="bg-white rounded-xl border border-yellow-200">
            <div className="px-4 py-3 border-b border-yellow-100 bg-yellow-50 rounded-t-xl">
              <h3 className="font-semibold text-yellow-800 text-sm">🪪 免許期限30日以内</h3>
            </div>
            <ul className="divide-y divide-gray-100">
              {licenseWarningList.length === 0 ? (
                <li className="px-4 py-3 text-sm text-gray-400">対象者なし</li>
              ) : (
                licenseWarningList.map((e) => (
                  <li key={e.id} className="px-4 py-3 flex justify-between items-center">
                    <Link href={`/employees/${e.id}`} className="text-sm font-medium text-gray-800 hover:text-blue-600">
                      {e.name}
                    </Link>
                    <span className="text-xs text-yellow-700 font-semibold bg-yellow-50 px-2 py-0.5 rounded-full border border-yellow-200">
                      残{daysUntil(e.license.expiryDate)}日
                    </span>
                  </li>
                ))
              )}
            </ul>
          </section>

          {/* Insurance expired */}
          <section className="bg-white rounded-xl border border-red-200">
            <div className="px-4 py-3 border-b border-red-100 bg-red-50 rounded-t-xl">
              <h3 className="font-semibold text-red-800 text-sm">🛡️ 保険期限切れ</h3>
            </div>
            <ul className="divide-y divide-gray-100">
              {insuranceExpiredList.length === 0 ? (
                <li className="px-4 py-3 text-sm text-gray-400">対象者なし</li>
              ) : (
                insuranceExpiredList.map((e) => (
                  <li key={e.id} className="px-4 py-3 flex justify-between items-center">
                    <Link href={`/employees/${e.id}`} className="text-sm font-medium text-gray-800 hover:text-blue-600">
                      {e.name}
                    </Link>
                    <span className="text-xs text-red-700 font-semibold bg-red-50 px-2 py-0.5 rounded-full border border-red-200">
                      {Math.abs(daysUntil(e.insurance.expiryDate))}日超過
                    </span>
                  </li>
                ))
              )}
            </ul>
          </section>

          {/* Aptitude not done */}
          <section className="bg-white rounded-xl border border-red-200">
            <div className="px-4 py-3 border-b border-red-100 bg-red-50 rounded-t-xl">
              <h3 className="font-semibold text-red-800 text-sm">📋 適性診断 未受診</h3>
            </div>
            <ul className="divide-y divide-gray-100">
              {aptitudeNotDoneList.length === 0 ? (
                <li className="px-4 py-3 text-sm text-gray-400">対象者なし</li>
              ) : (
                aptitudeNotDoneList.map((e) => (
                  <li key={e.id} className="px-4 py-3 flex justify-between items-center">
                    <Link href={`/employees/${e.id}`} className="text-sm font-medium text-gray-800 hover:text-blue-600">
                      {e.name}
                    </Link>
                    <span className="text-xs text-red-700 font-semibold bg-red-50 px-2 py-0.5 rounded-full border border-red-200">
                      未受診
                    </span>
                  </li>
                ))
              )}
            </ul>
          </section>
        </div>

      </div>
    </div>
  );
}
