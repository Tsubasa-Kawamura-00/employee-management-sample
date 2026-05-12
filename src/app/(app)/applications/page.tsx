'use client';

import { useState, useRef } from 'react';
import Header from '@/components/layout/Header';

type FormType = 'license' | 'insurance' | 'route';

const FORM_LABELS: Record<FormType, string> = {
  license: '🪪 免許証更新申請',
  insurance: '🛡️ 保険更新申請',
  route: '🗺️ 通勤経路変更申請',
};

export default function ApplicationsPage() {
  const [formType, setFormType] = useState<FormType>('license');
  const [submitted, setSubmitted] = useState(false);
  const [ocrLoading, setOcrLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // License form state
  const [licenseNumber, setLicenseNumber] = useState('');
  const [licenseType, setLicenseType] = useState('');
  const [licenseExpiry, setLicenseExpiry] = useState('');

  // Insurance form state
  const [insCompany, setInsCompany] = useState('');
  const [insPolicyNumber, setInsPolicyNumber] = useState('');
  const [insExpiry, setInsExpiry] = useState('');
  const [insPersonal, setInsPersonal] = useState('');
  const [insProperty, setInsProperty] = useState('');

  // Route form state
  const [routeDesc, setRouteDesc] = useState('');
  const [routeDistance, setRouteDistance] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setPreview(reader.result as string);
      // Simulate OCR processing
      setOcrLoading(true);
      setTimeout(() => {
        setOcrLoading(false);
        // Mock OCR: set expiry date
        if (formType === 'license') setLicenseExpiry('2029-04-15');
        if (formType === 'insurance') setInsExpiry('2027-05-31');
      }, 2000);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setPreview(null);
    setLicenseNumber('');
    setLicenseType('');
    setLicenseExpiry('');
    setInsCompany('');
    setInsPolicyNumber('');
    setInsExpiry('');
    setInsPersonal('');
    setInsProperty('');
    setRouteDesc('');
    setRouteDistance('');
    if (fileRef.current) fileRef.current.value = '';
  };

  if (submitted) {
    return (
      <div>
        <Header title="申請フォーム" />
        <div className="p-4 md:p-6">
          <div className="max-w-lg mx-auto bg-white rounded-xl border border-green-200 p-6 md:p-8 text-center">
            <div className="text-5xl mb-4">✅</div>
            <h2 className="text-xl font-bold text-green-800 mb-2">申請を受け付けました</h2>
            <p className="text-gray-600 text-sm mb-6">
              担当者が内容を確認し、承認後にシステムへ反映されます。
            </p>
            <button
              onClick={handleReset}
              className="bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              新しい申請をする
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header title="申請フォーム" subtitle="免許更新・保険更新・経路変更の申請" />
      <div className="p-4 md:p-6">
        <div className="max-w-2xl">

          {/* Form type selector */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {(Object.entries(FORM_LABELS) as [FormType, string][]).map(([key, label]) => (
              <button
                key={key}
                onClick={() => { setFormType(key); setPreview(null); setOcrLoading(false); }}
                className={`p-3 rounded-xl border text-sm font-medium text-center transition-colors ${
                  formType === key
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
            <h2 className="text-base font-semibold text-gray-800">{FORM_LABELS[formType]}</h2>

            {/* Photo upload */}
            {(formType === 'license' || formType === 'insurance') && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  📷 写真アップロード（スマホカメラ推奨）
                </label>
                <div
                  className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center cursor-pointer hover:border-blue-400 transition-colors"
                  onClick={() => fileRef.current?.click()}
                >
                  {preview ? (
                    <div className="space-y-2">
                      <img src={preview} alt="preview" className="max-h-40 mx-auto rounded-lg object-cover" />
                      {ocrLoading && (
                        <div className="flex items-center justify-center gap-2 text-blue-600 text-sm">
                          <span className="animate-spin">⟳</span>
                          OCR処理中... 有効期限を自動読み取りしています
                        </div>
                      )}
                      {!ocrLoading && (
                        <p className="text-green-600 text-sm font-medium">✓ OCR読み取り完了</p>
                      )}
                    </div>
                  ) : (
                    <div className="text-gray-400">
                      <div className="text-4xl mb-2">📷</div>
                      <p className="text-sm">タップして写真を選択</p>
                      <p className="text-xs mt-1">免許証・保険証券をカメラで撮影してアップロード</p>
                    </div>
                  )}
                </div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </div>
            )}

            {/* License form */}
            {formType === 'license' && (
              <>
                <FormField label="免許証番号" required>
                  <input type="text" value={licenseNumber} onChange={(e) => setLicenseNumber(e.target.value)}
                    className="form-input" placeholder="12桁の番号" required />
                </FormField>
                <FormField label="免許種類" required>
                  <select value={licenseType} onChange={(e) => setLicenseType(e.target.value)} className="form-input" required>
                    <option value="">選択してください</option>
                    <option>大型第一種</option>
                    <option>中型第一種</option>
                    <option>普通第一種</option>
                    <option>大型第二種</option>
                  </select>
                </FormField>
                <FormField label="有効期限" required>
                  <input type="date" value={licenseExpiry} onChange={(e) => setLicenseExpiry(e.target.value)}
                    className="form-input" required />
                  {licenseExpiry && <p className="text-xs text-green-600 mt-1">✓ OCRにより自動入力されました（要確認）</p>}
                </FormField>
              </>
            )}

            {/* Insurance form */}
            {formType === 'insurance' && (
              <>
                <FormField label="保険会社名" required>
                  <input type="text" value={insCompany} onChange={(e) => setInsCompany(e.target.value)}
                    className="form-input" placeholder="例：東京海上日動" required />
                </FormField>
                <FormField label="証券番号" required>
                  <input type="text" value={insPolicyNumber} onChange={(e) => setInsPolicyNumber(e.target.value)}
                    className="form-input" placeholder="例：TK-2025-001234" required />
                </FormField>
                <div className="grid grid-cols-2 gap-4">
                  <FormField label="対人賠償額">
                    <input type="text" value={insPersonal} onChange={(e) => setInsPersonal(e.target.value)}
                      className="form-input" placeholder="例：無制限" />
                  </FormField>
                  <FormField label="対物賠償額">
                    <input type="text" value={insProperty} onChange={(e) => setInsProperty(e.target.value)}
                      className="form-input" placeholder="例：3,000万円" />
                  </FormField>
                </div>
                <FormField label="有効期限" required>
                  <input type="date" value={insExpiry} onChange={(e) => setInsExpiry(e.target.value)}
                    className="form-input" required />
                  {insExpiry && <p className="text-xs text-green-600 mt-1">✓ OCRにより自動入力されました（要確認）</p>}
                </FormField>
              </>
            )}

            {/* Route form */}
            {formType === 'route' && (
              <>
                <FormField label="通勤経路（詳細）" required>
                  <textarea
                    value={routeDesc}
                    onChange={(e) => setRouteDesc(e.target.value)}
                    className="form-input resize-none h-24"
                    placeholder="例：自宅（江東区）→ 都道 20号 → 国道 14号 → 職場"
                    required
                  />
                </FormField>
                <FormField label="通勤距離（km）" required>
                  <input type="number" step="0.1" value={routeDistance} onChange={(e) => setRouteDistance(e.target.value)}
                    className="form-input" placeholder="例：12.5" required />
                </FormField>
                <div className="bg-gray-50 rounded-xl p-4 border border-dashed border-gray-300 text-center text-sm text-gray-400">
                  🗺️ Googleマップで経路を描画（本番機能）
                </div>
              </>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-sm hover:bg-blue-700 transition-colors"
            >
              申請を送信する
            </button>
          </form>
        </div>
      </div>

      <style jsx>{`
        .form-input {
          width: 100%;
          padding: 0.625rem 1rem;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          font-size: 0.875rem;
          outline: none;
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .form-input:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }
      `}</style>
    </div>
  );
}

function FormField({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}
