
import { UserRole } from './types';
import type { Account, Credential } from './types';

export const MOCK_ACCOUNTS: Account[] = [
  { address: '5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY', name: '//Alice', balance: 100000, role: UserRole.Institution },
  { address: '5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty', name: '//Bob', balance: 100000, role: UserRole.Student },
  { address: '5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y', name: '//Charlie', balance: 100000, role: UserRole.Student },
  { address: '5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjHs7cVNCsU1pcoVv', name: '//Dave', balance: 100000, role: UserRole.Council },
  { address: '5HGjWAeFDfFCWPsjFQdVV2Msvz2XtMktvgPWDABaLp6wRbLD', name: '//Eve', balance: 100000, role: UserRole.Institution },
];

export const MOCK_CREDENTIALS: Credential[] = [
  {
    id: 'cred-1',
    studentId: MOCK_ACCOUNTS[1].address, // Bob
    degreeHash: '0x1a2b3c4d5e6f...',
    issuer: MOCK_ACCOUNTS[0].address, // Alice
    timestamp: new Date('2023-05-20T00:00:00Z').getTime(),
    revoked: false,
  },
  {
    id: 'cred-2',
    studentId: MOCK_ACCOUNTS[2].address, // Charlie
    degreeHash: '0x7g8h9i0j1k2l...',
    issuer: MOCK_ACCOUNTS[4].address, // Eve
    timestamp: new Date('2024-01-15T00:00:00Z').getTime(),
    revoked: false,
  },
    {
    id: 'cred-3',
    studentId: MOCK_ACCOUNTS[1].address, // Bob
    degreeHash: '0x3m4n5o6p7q8r...',
    issuer: MOCK_ACCOUNTS[4].address, // Eve
    timestamp: new Date('2022-11-30T00:00:00Z').getTime(),
    revoked: true,
  },
];
