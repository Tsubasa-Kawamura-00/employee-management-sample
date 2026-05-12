export type Role = 'admin' | 'staff' | 'driver';

export type EmployeeStatus = 'valid' | 'warning' | 'expired';

export interface LicenseInfo {
  number: string;
  type: string;
  expiryDate: string; // ISO date string
  imageUrl?: string;
}

export interface InsuranceInfo {
  company: string;
  policyNumber: string;
  personalLiability: string;
  propertyLiability: string;
  expiryDate: string; // ISO date string
}

export interface AptitudeTest {
  testDate: string; // ISO date string
  result: string;
  note: string;
}

export interface AccidentRecord {
  date: string;
  description: string;
  penaltyPoints: number;
}

export interface CommuteRoute {
  description: string;
  distanceKm: number;
  mapUrl?: string;
}

export interface Employee {
  id: string;
  name: string;
  nameKana: string;
  birthDate: string;
  hireDate: string;
  address: string;
  branch: string;
  role: 'driver' | 'manager';
  license: LicenseInfo;
  insurance: InsuranceInfo;
  aptitudeTest: AptitudeTest | null;
  accidentRecords: AccidentRecord[];
  commuteRoute: CommuteRoute;
  status: EmployeeStatus;
}

export interface User {
  id: string;
  name: string;
  role: Role;
  branch: string;
  employeeId?: string; // for driver role
}

export interface AlertSummary {
  licenseExpiringSoon: number;
  insuranceExpired: number;
  aptitudeNotDone: number;
}

export interface BranchStatus {
  branch: string;
  total: number;
  valid: number;
  warning: number;
  expired: number;
}
