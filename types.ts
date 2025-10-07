export enum UserRole {
  Institution = 'Institution',
  Student = 'Student',
  Council = 'Council',
  None = 'None',
}

export interface Account {
  address: string;
  name: string;
  balance: number;
  role: UserRole;
}

export interface Credential {
  id: string;
  studentId: string; // Corresponds to an Account address
  degreeHash: string;
  issuer: string; // Corresponds to an Account address
  timestamp: number;
  revoked: boolean;
}

export interface Toast {
  type: 'success' | 'info' | 'error';
  message: string;
  txHash?: string;
}