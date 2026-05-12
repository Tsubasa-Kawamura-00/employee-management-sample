import { Employee, User, BranchStatus } from '@/types';

// 今日を基準にした日付ヘルパー
const today = new Date('2026-05-13');
const addDays = (days: number): string => {
  const d = new Date(today);
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
};

export const mockEmployees: Employee[] = [
  {
    id: 'emp-001',
    name: '田中 太郎',
    nameKana: 'タナカ タロウ',
    birthDate: '1985-04-15',
    hireDate: '2010-06-01',
    address: '東京都江東区有明1-2-3',
    branch: '東京本社',
    role: 'driver',
    license: {
      number: '123456789012',
      type: '大型第一種',
      expiryDate: addDays(20), // 期限切れまで20日（警告）
    },
    insurance: {
      company: '東京海上日動',
      policyNumber: 'TK-2024-001234',
      personalLiability: '無制限',
      propertyLiability: '2,000万円',
      expiryDate: addDays(120),
    },
    aptitudeTest: {
      testDate: '2025-11-10',
      result: '問題なし',
      note: '特になし',
    },
    accidentRecords: [],
    commuteRoute: {
      description: '自宅（江東区）→ 首都高速→ 東京本社',
      distanceKm: 8.5,
    },
    status: 'warning',
  },
  {
    id: 'emp-002',
    name: '鈴木 花子',
    nameKana: 'スズキ ハナコ',
    birthDate: '1990-08-22',
    hireDate: '2015-04-01',
    address: '東京都墨田区押上4-5-6',
    branch: '東京本社',
    role: 'driver',
    license: {
      number: '234567890123',
      type: '普通第一種',
      expiryDate: addDays(180),
    },
    insurance: {
      company: '損保ジャパン',
      policyNumber: 'SJ-2024-005678',
      personalLiability: '無制限',
      propertyLiability: '5,000万円',
      expiryDate: addDays(-10), // 期限切れ（赤）
    },
    aptitudeTest: {
      testDate: '2025-09-05',
      result: '問題なし',
      note: '速度超過傾向に注意',
    },
    accidentRecords: [
      {
        date: '2023-07-14',
        description: '軽微な接触事故（駐車場内）',
        penaltyPoints: 2,
      },
    ],
    commuteRoute: {
      description: '自宅（墨田区）→ 一般道→ 東京本社',
      distanceKm: 5.2,
    },
    status: 'expired',
  },
  {
    id: 'emp-003',
    name: '山田 次郎',
    nameKana: 'ヤマダ ジロウ',
    birthDate: '1978-12-03',
    hireDate: '2005-10-15',
    address: '大阪府大阪市北区梅田1-7-8',
    branch: '大阪営業所',
    role: 'driver',
    license: {
      number: '345678901234',
      type: '大型第一種',
      expiryDate: addDays(15), // 期限切れまで15日（警告）
    },
    insurance: {
      company: 'あいおいニッセイ同和',
      policyNumber: 'AN-2024-009012',
      personalLiability: '無制限',
      propertyLiability: '3,000万円',
      expiryDate: addDays(90),
    },
    aptitudeTest: null, // 適性診断未受診（赤）
    accidentRecords: [],
    commuteRoute: {
      description: '自宅（大阪市北区）→ 阪神高速→ 大阪営業所',
      distanceKm: 12.0,
    },
    status: 'expired',
  },
  {
    id: 'emp-004',
    name: '佐藤 美咲',
    nameKana: 'サトウ ミサキ',
    birthDate: '1995-03-18',
    hireDate: '2020-04-01',
    address: '大阪府大阪市西区江之子島2-1-4',
    branch: '大阪営業所',
    role: 'driver',
    license: {
      number: '456789012345',
      type: '普通第一種',
      expiryDate: addDays(365),
    },
    insurance: {
      company: '三井住友海上',
      policyNumber: 'MS-2025-003456',
      personalLiability: '無制限',
      propertyLiability: '2,000万円',
      expiryDate: addDays(200),
    },
    aptitudeTest: {
      testDate: '2026-01-20',
      result: '良好',
      note: '次回は2027年1月予定',
    },
    accidentRecords: [],
    commuteRoute: {
      description: '自宅（大阪市西区）→ 一般道→ 大阪営業所',
      distanceKm: 3.8,
    },
    status: 'valid',
  },
  {
    id: 'emp-005',
    name: '伊藤 健一',
    nameKana: 'イトウ ケンイチ',
    birthDate: '1982-06-25',
    hireDate: '2008-09-01',
    address: '愛知県名古屋市中村区名駅3-15-1',
    branch: '名古屋営業所',
    role: 'driver',
    license: {
      number: '567890123456',
      type: '大型第一種',
      expiryDate: addDays(25), // 期限切れまで25日（警告）
    },
    insurance: {
      company: '東京海上日動',
      policyNumber: 'TK-2025-007890',
      personalLiability: '無制限',
      propertyLiability: '5,000万円',
      expiryDate: addDays(150),
    },
    aptitudeTest: {
      testDate: '2025-12-15',
      result: '注意',
      note: '疲労蓄積に注意。休憩管理を徹底すること',
    },
    accidentRecords: [
      {
        date: '2024-03-22',
        description: '追突事故（高速道路）',
        penaltyPoints: 6,
      },
    ],
    commuteRoute: {
      description: '自宅（名古屋市中村区）→ 名古屋高速→ 名古屋営業所',
      distanceKm: 15.3,
    },
    status: 'warning',
  },
  {
    id: 'emp-006',
    name: '渡辺 純子',
    nameKana: 'ワタナベ ジュンコ',
    birthDate: '1988-11-07',
    hireDate: '2018-07-15',
    address: '愛知県名古屋市熱田区六野1-10-2',
    branch: '名古屋営業所',
    role: 'driver',
    license: {
      number: '678901234567',
      type: '中型第一種',
      expiryDate: addDays(400),
    },
    insurance: {
      company: '損保ジャパン',
      policyNumber: 'SJ-2025-011234',
      personalLiability: '無制限',
      propertyLiability: '3,000万円',
      expiryDate: addDays(-5), // 期限切れ（赤）
    },
    aptitudeTest: {
      testDate: '2026-02-10',
      result: '問題なし',
      note: '特になし',
    },
    accidentRecords: [],
    commuteRoute: {
      description: '自宅（名古屋市熱田区）→ 一般道→ 名古屋営業所',
      distanceKm: 7.1,
    },
    status: 'expired',
  },
  {
    id: 'emp-007',
    name: '中村 浩二',
    nameKana: 'ナカムラ コウジ',
    birthDate: '1992-09-30',
    hireDate: '2022-03-01',
    address: '東京都品川区大崎2-6-1',
    branch: '東京本社',
    role: 'driver',
    license: {
      number: '789012345678',
      type: '普通第一種',
      expiryDate: addDays(500),
    },
    insurance: {
      company: 'あいおいニッセイ同和',
      policyNumber: 'AN-2025-015678',
      personalLiability: '無制限',
      propertyLiability: '2,000万円',
      expiryDate: addDays(280),
    },
    aptitudeTest: {
      testDate: '2026-03-05',
      result: '良好',
      note: '特になし',
    },
    accidentRecords: [],
    commuteRoute: {
      description: '自宅（品川区）→ 一般道→ 東京本社',
      distanceKm: 11.2,
    },
    status: 'valid',
  },
  {
    id: 'emp-008',
    name: '小林 直樹',
    nameKana: 'コバヤシ ナオキ',
    birthDate: '1975-02-14',
    hireDate: '2000-01-10',
    address: '大阪府大阪市住之江区南港北1-5-2',
    branch: '大阪営業所',
    role: 'driver',
    license: {
      number: '890123456789',
      type: '大型第一種',
      expiryDate: addDays(600),
    },
    insurance: {
      company: '三井住友海上',
      policyNumber: 'MS-2025-019012',
      personalLiability: '無制限',
      propertyLiability: '5,000万円',
      expiryDate: addDays(320),
    },
    aptitudeTest: {
      testDate: '2026-04-01',
      result: '問題なし',
      note: '長距離運転の経験豊富',
    },
    accidentRecords: [],
    commuteRoute: {
      description: '自宅（大阪市住之江区）→ 阪神高速→ 大阪営業所',
      distanceKm: 6.5,
    },
    status: 'valid',
  },
];

export const mockUsers: User[] = [
  { id: 'user-admin', name: '山本 管理者', role: 'admin', branch: '東京本社' },
  { id: 'user-staff', name: '高橋 事務子', role: 'staff', branch: '東京本社' },
  { id: 'user-driver', name: '田中 太郎', role: 'driver', branch: '東京本社', employeeId: 'emp-001' },
];

export const loginCredentials = [
  { id: 'admin01', password: 'pass1234', userId: 'user-admin' },
  { id: 'staff01', password: 'pass1234', userId: 'user-staff' },
  { id: 'driver01', password: 'pass1234', userId: 'user-driver' },
];

export const getBranchStatuses = (): BranchStatus[] => {
  const branches = ['東京本社', '大阪営業所', '名古屋営業所'];
  return branches.map((branch) => {
    const emps = mockEmployees.filter((e) => e.branch === branch);
    return {
      branch,
      total: emps.length,
      valid: emps.filter((e) => e.status === 'valid').length,
      warning: emps.filter((e) => e.status === 'warning').length,
      expired: emps.filter((e) => e.status === 'expired').length,
    };
  });
};

export const getAlertSummary = () => {
  const today = new Date('2026-05-13');
  const thirtyDaysLater = new Date(today);
  thirtyDaysLater.setDate(thirtyDaysLater.getDate() + 30);

  const licenseExpiringSoon = mockEmployees.filter((e) => {
    const exp = new Date(e.license.expiryDate);
    return exp >= today && exp <= thirtyDaysLater;
  }).length;

  const insuranceExpired = mockEmployees.filter((e) => {
    const exp = new Date(e.insurance.expiryDate);
    return exp < today;
  }).length;

  const aptitudeNotDone = mockEmployees.filter((e) => e.aptitudeTest === null).length;

  return { licenseExpiringSoon, insuranceExpired, aptitudeNotDone };
};
