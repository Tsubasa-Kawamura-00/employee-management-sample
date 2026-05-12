'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import StatusBadge from '@/components/employees/StatusBadge';
import { mockEmployees } from '@/data/mockData';
import { EmployeeStatus } from '@/types';

const formatDate = (d: string) => {
  const date = new Date(d);
  return `${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, '0')}/${String(date.getDate()).padStart(2, '0')}`;
};

const TODAY = new Date('2026-05-13');
const daysUntil = (dateStr: string) =>
  Math.ceil((new Date(dateStr).getTime() - TODAY.getTime()) / (1000 * 60 * 60 * 24));

export default function EmployeesPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<EmployeeStatus | 'all'>('all');

  const filtered = mockEmployees.filter((e) => {
    const matchSearch = e.name.includes(search) || e.nameKana.includes(search) || e.branch.includes(search);
    const matchStatus = statusFilter === 'all' || e.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div>
      <Header title="従業員一覧" subtitle="在籍ドライバーのコンプライアンス状況" />
      <div className="p-4 md:p-6 space-y-4">

        {/* Filters */}
        <div className="flex flex-col gap-2">
          <input
            type="text"
            placeholder="氏名・カナ・拠点で検索..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex gap-2 overflow-x-auto pb-1">
            {(['all', 'valid', 'warning', 'expired'] as const).map((s) => {
              const labels = { all: 'すべて', valid: '有効', warning: '要確認', expired: '期限切れ' };
              const active = statusFilter === s;
              return (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border whitespace-nowrap ${
                    active
                      ? s === 'all' ? 'bg-blue-600 text-white border-blue-600'
                        : s === 'valid' ? 'bg-green-600 text-white border-green-600'
                        : s === 'warning' ? 'bg-yellow-500 text-white border-yellow-500'
                        : 'bg-red-600 text-white border-red-600'
                      : 'bg-white text-gray-600 border-gray-300'
                  }`}
                >
                  {labels[s]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Count */}
        <p className="text-xs text-gray-500">{filtered.length}名表示中（全{mockEmployees.length}名）</p>

        {/* モバイル: カードリスト */}
        <div className="md:hidden space-y-3">
          {filtered.map((e) => {
            const licDays = daysUntil(e.license.expiryDate);
            const insDays = daysUntil(e.insurance.expiryDate);
            return (
              <Link key={e.id} href={`/employees/${e.id}`} className="block bg-white rounded-xl border border-gray-200 p-4 active:bg-gray-50">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="font-semibold text-gray-900">{e.name}</div>
                    <div className="text-xs text-gray-400">{e.branch}</div>
                  </div>
                  <StatusBadge status={e.status} />
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs mt-3">
                  <div>
                    <span className="text-gray-400">免許期限</span>
                    <div className={licDays < 0 ? 'text-red-600 font-semibold' : licDays <= 30 ? 'text-yellow-600 font-semibold' : 'text-gray-700'}>
                      {formatDate(e.license.expiryDate)}
                      {licDays >= 0 && licDays <= 30 && <span className="ml-1">（残{licDays}日）</span>}
                      {licDays < 0 && <span className="ml-1">（{Math.abs(licDays)}日超過）</span>}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-400">保険期限</span>
                    <div className={insDays < 0 ? 'text-red-600 font-semibold' : 'text-gray-700'}>
                      {formatDate(e.insurance.expiryDate)}
                      {insDays < 0 && <span className="ml-1">（{Math.abs(insDays)}日超過）</span>}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-400">適性診断</span>
                    <div className={e.aptitudeTest ? 'text-gray-700' : 'text-red-600 font-semibold'}>
                      {e.aptitudeTest ? e.aptitudeTest.result : '未受診'}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
          {filtered.length === 0 && (
            <div className="py-12 text-center text-gray-400 text-sm">該当する従業員がいません</div>
          )}
        </div>

        {/* PC: テーブル */}
        <div className="hidden md:block bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">氏名</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">拠点</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">免許有効期限</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">保険有効期限</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">適性診断</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">ステータス</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((e) => {
                  const licDays = daysUntil(e.license.expiryDate);
                  const insDays = daysUntil(e.insurance.expiryDate);
                  return (
                    <tr key={e.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-medium text-gray-900">{e.name}</div>
                        <div className="text-xs text-gray-400">{e.nameKana}</div>
                      </td>
                      <td className="px-4 py-3 text-gray-700">{e.branch}</td>
                      <td className="px-4 py-3">
                        <div className={licDays < 0 ? 'text-red-600 font-semibold' : licDays <= 30 ? 'text-yellow-600 font-semibold' : 'text-gray-700'}>
                          {formatDate(e.license.expiryDate)}
                        </div>
                        {licDays < 0 && <div className="text-xs text-red-500">{Math.abs(licDays)}日超過</div>}
                        {licDays >= 0 && licDays <= 30 && <div className="text-xs text-yellow-500">残{licDays}日</div>}
                      </td>
                      <td className="px-4 py-3">
                        <div className={insDays < 0 ? 'text-red-600 font-semibold' : 'text-gray-700'}>
                          {formatDate(e.insurance.expiryDate)}
                        </div>
                        {insDays < 0 && <div className="text-xs text-red-500">{Math.abs(insDays)}日超過</div>}
                      </td>
                      <td className="px-4 py-3">
                        {e.aptitudeTest ? (
                          <div>
                            <div className="text-gray-700">{formatDate(e.aptitudeTest.testDate)}</div>
                            <div className="text-xs text-gray-400">{e.aptitudeTest.result}</div>
                          </div>
                        ) : (
                          <span className="text-red-600 font-semibold text-xs">未受診</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={e.status} />
                      </td>
                      <td className="px-4 py-3">
                        <Link href={`/employees/${e.id}`} className="text-blue-600 hover:text-blue-800 text-xs font-medium hover:underline">
                          詳細 →
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="py-12 text-center text-gray-400 text-sm">該当する従業員がいません</div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
