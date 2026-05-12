'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import StatusBadge from '@/components/employees/StatusBadge';
import { mockEmployees } from '@/data/mockData';
import { exportDriverReport } from '@/lib/pdfExport';

export default function AuditPage() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [exporting, setExporting] = useState(false);

  const toggleAll = () => {
    if (selected.size === mockEmployees.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(mockEmployees.map((e) => e.id)));
    }
  };

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleExport = async () => {
    if (selected.size === 0) return;
    setExporting(true);
    const targets = mockEmployees.filter((e) => selected.has(e.id));
    try {
      await exportDriverReport(targets);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div>
      <Header title="監査用一括出力" subtitle="運転者台帳・教育記録をPDFで出力します" />
      <div className="p-4 md:p-6 space-y-4">

        {/* Export button */}
        <div className="flex items-center justify-between bg-blue-50 border border-blue-200 rounded-xl px-5 py-4">
          <div>
            <p className="font-semibold text-blue-900 text-sm">{selected.size}名 選択中</p>
            <p className="text-blue-700 text-xs mt-0.5">トラック協会書式に準拠した運転者台帳をPDF出力します</p>
          </div>
          <button
            onClick={handleExport}
            disabled={selected.size === 0 || exporting}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
              selected.size === 0 || exporting
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {exporting ? '⟳ 生成中...' : '📄 PDF出力'}
          </button>
        </div>

        {/* Employee selection table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-x-auto">
          <table className="w-full text-sm min-w-[500px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-4 py-3 w-10">
                  <input
                    type="checkbox"
                    checked={selected.size === mockEmployees.length}
                    onChange={toggleAll}
                    className="rounded"
                  />
                </th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">氏名</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">拠点</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">ステータス</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">免許有効期限</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">保険有効期限</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {mockEmployees.map((e) => {
                const isChecked = selected.has(e.id);
                const formatDate = (d: string) => {
                  const date = new Date(d);
                  return `${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, '0')}/${String(date.getDate()).padStart(2, '0')}`;
                };
                return (
                  <tr
                    key={e.id}
                    className={`cursor-pointer transition-colors ${isChecked ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
                    onClick={() => toggle(e.id)}
                  >
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggle(e.id)}
                        onClick={(ev) => ev.stopPropagation()}
                        className="rounded"
                      />
                    </td>
                    <td className="px-4 py-3 font-medium text-gray-900">{e.name}</td>
                    <td className="px-4 py-3 text-gray-700">{e.branch}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={e.status} />
                    </td>
                    <td className="px-4 py-3 text-gray-700">{formatDate(e.license.expiryDate)}</td>
                    <td className="px-4 py-3 text-gray-700">{formatDate(e.insurance.expiryDate)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Info note */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-5 py-4">
          <p className="text-yellow-800 text-sm font-medium">📌 出力内容について</p>
          <ul className="text-yellow-700 text-xs mt-2 space-y-1 list-disc list-inside">
            <li>運転者台帳（基本情報・免許・保険・適性診断・経路）</li>
            <li>トラック協会の巡回指導チェックリスト準拠レイアウト</li>
            <li>個人情報保護のため、PDFは暗号化推奨（本番機能）</li>
          </ul>
        </div>

      </div>
    </div>
  );
}
