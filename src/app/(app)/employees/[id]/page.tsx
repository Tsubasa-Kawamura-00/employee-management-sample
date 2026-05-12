'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import StatusBadge from '@/components/employees/StatusBadge';
import { mockEmployees } from '@/data/mockData';

const formatDate = (d: string) => {
  const date = new Date(d);
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
};

const TODAY = new Date('2026-05-13');
const daysUntil = (dateStr: string) =>
  Math.ceil((new Date(dateStr).getTime() - TODAY.getTime()) / (1000 * 60 * 60 * 24));

const TABS = ['基本情報', '免許情報', '任意保険', '適性診断', '通勤経路'] as const;

export default function EmployeeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const employee = mockEmployees.find((e) => e.id === id);
  const [activeTab, setActiveTab] = useState<typeof TABS[number]>('基本情報');

  if (!employee) {
    return (
      <div className="p-6">
        <p className="text-gray-500">従業員が見つかりません。</p>
        <Link href="/employees" className="text-blue-600 hover:underline text-sm mt-2 block">← 一覧に戻る</Link>
      </div>
    );
  }

  return (
    <div>
      <Header
        title={`${employee.name} さんのカルテ`}
        subtitle={`${employee.nameKana} ／ ${employee.branch}`}
      />
      <div className="p-4 md:p-6 space-y-4">

        {/* Back + status */}
        <div className="flex items-center justify-between">
          <Link href="/employees" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
            ← 一覧に戻る
          </Link>
          <StatusBadge status={employee.status} />
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="flex border-b border-gray-200 overflow-x-auto">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-3 text-xs md:text-sm md:px-4 font-medium whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === tab
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="p-4 md:p-6">
            {/* 基本情報 */}
            {activeTab === '基本情報' && (
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                <InfoRow label="氏名" value={employee.name} />
                <InfoRow label="フリガナ" value={employee.nameKana} />
                <InfoRow label="生年月日" value={formatDate(employee.birthDate)} />
                <InfoRow label="採用日" value={formatDate(employee.hireDate)} />
                <InfoRow label="住所" value={employee.address} full />
                <InfoRow label="所属拠点" value={employee.branch} />
              </dl>
            )}

            {/* 免許情報 */}
            {activeTab === '免許情報' && (
              <div className="space-y-4">
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  <InfoRow label="免許証番号" value={employee.license.number} />
                  <InfoRow label="免許種類" value={employee.license.type} />
                  <InfoRow
                    label="有効期限"
                    value={
                      <span className={daysUntil(employee.license.expiryDate) <= 30 ? 'text-red-600 font-semibold' : ''}>
                        {formatDate(employee.license.expiryDate)}
                        {daysUntil(employee.license.expiryDate) >= 0 && daysUntil(employee.license.expiryDate) <= 30 && (
                          <span className="ml-2 text-yellow-600 text-xs">（残{daysUntil(employee.license.expiryDate)}日）</span>
                        )}
                      </span>
                    }
                  />
                </dl>
                <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-dashed border-gray-300 text-center text-sm text-gray-400">
                  📷 免許証画像（スマホからアップロード）
                </div>

                {/* Accident records */}
                {employee.accidentRecords.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2 text-sm">事故・違反歴</h3>
                    <div className="space-y-2">
                      {employee.accidentRecords.map((rec, i) => (
                        <div key={i} className="bg-red-50 border border-red-200 rounded-lg p-3">
                          <div className="flex justify-between text-sm">
                            <span className="font-medium text-red-800">{formatDate(rec.date)}</span>
                            <span className="text-red-600">罰点 {rec.penaltyPoints}点</span>
                          </div>
                          <p className="text-sm text-red-700 mt-1">{rec.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {employee.accidentRecords.length === 0 && (
                  <p className="text-sm text-gray-400">事故・違反歴：なし</p>
                )}
              </div>
            )}

            {/* 任意保険 */}
            {activeTab === '任意保険' && (
              <div className="space-y-4">
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  <InfoRow label="保険会社" value={employee.insurance.company} />
                  <InfoRow label="証券番号" value={employee.insurance.policyNumber} />
                  <InfoRow label="対人賠償" value={employee.insurance.personalLiability} />
                  <InfoRow label="対物賠償" value={employee.insurance.propertyLiability} />
                  <InfoRow
                    label="有効期限"
                    value={
                      <span className={daysUntil(employee.insurance.expiryDate) < 0 ? 'text-red-600 font-semibold' : ''}>
                        {formatDate(employee.insurance.expiryDate)}
                        {daysUntil(employee.insurance.expiryDate) < 0 && (
                          <span className="ml-2 text-red-500 text-xs">（{Math.abs(daysUntil(employee.insurance.expiryDate))}日超過）</span>
                        )}
                      </span>
                    }
                  />
                </dl>
                <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-dashed border-gray-300 text-center text-sm text-gray-400">
                  📷 保険証券画像（スマホからアップロード）
                </div>
              </div>
            )}

            {/* 適性診断 */}
            {activeTab === '適性診断' && (
              <div>
                {employee.aptitudeTest ? (
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                    <InfoRow label="受診日" value={formatDate(employee.aptitudeTest.testDate)} />
                    <InfoRow label="診断結果" value={employee.aptitudeTest.result} />
                    <InfoRow label="指導記録メモ" value={employee.aptitudeTest.note} full />
                  </dl>
                ) : (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                    <p className="text-red-700 font-semibold text-lg">⚠️ 適性診断が未受診です</p>
                    <p className="text-red-600 text-sm mt-2">法令上の受診義務があります。速やかに受診してください。</p>
                  </div>
                )}
                <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-dashed border-gray-300 text-center text-sm text-gray-400">
                  📄 診断結果PDF・画像（アップロード）
                </div>
              </div>
            )}

            {/* 通勤経路 */}
            {activeTab === '通勤経路' && (
              <div className="space-y-4">
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  <InfoRow label="通勤経路" value={employee.commuteRoute.description} full />
                  <InfoRow label="距離" value={`${employee.commuteRoute.distanceKm} km`} />
                </dl>
                {/* Map placeholder */}
                <div className="bg-gray-100 rounded-xl overflow-hidden" style={{ height: 280 }}>
                  <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm border border-dashed border-gray-300 rounded-xl">
                    <div className="text-center">
                      <div className="text-4xl mb-2">🗺️</div>
                      <p>Googleマップ 経路表示エリア</p>
                      <p className="text-xs mt-1">{employee.commuteRoute.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value, full }: { label: string; value: React.ReactNode; full?: boolean }) {
  return (
    <div className={full ? 'sm:col-span-2' : ''}>
      <dt className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">{label}</dt>
      <dd className="text-sm text-gray-900">{value}</dd>
    </div>
  );
}
