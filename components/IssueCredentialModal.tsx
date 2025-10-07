import React, { useState } from 'react';
import type { Credential } from '../types';
import { MOCK_ACCOUNTS } from '../constants';
import { UserRole } from '../types';
import { LoadingSpinnerIcon } from './icons/LoadingSpinnerIcon';

interface IssueCredentialModalProps {
  onClose: () => void;
  onSubmit: (newCredential: Omit<Credential, 'id' | 'timestamp'>) => void;
  issuerAddress: string;
  isActionPending: boolean;
}

export const IssueCredentialModal: React.FC<IssueCredentialModalProps> = ({ onClose, onSubmit, issuerAddress, isActionPending }) => {
  const [studentId, setStudentId] = useState('');
  const [degreeHash, setDegreeHash] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (studentId && degreeHash) {
      onSubmit({
        studentId,
        degreeHash,
        issuer: issuerAddress,
        revoked: false,
      });
      // Don't close immediately, let the App component handle the flow
    }
  };

  const studentAccounts = MOCK_ACCOUNTS.filter(acc => acc.role === UserRole.Student);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 animate-fade-in">
      <div className="bg-substrate-gray-800 rounded-lg shadow-xl w-full max-w-lg m-4 animate-slide-up">
        <div className="p-6 border-b border-substrate-gray-700 flex justify-between items-center">
          <h2 className="text-xl font-bold">Issue New Credential</h2>
          <button onClick={onClose} disabled={isActionPending} className="text-substrate-gray-400 hover:text-white text-2xl disabled:opacity-50">&times;</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4">
            <div>
              <label htmlFor="studentId" className="block text-sm font-medium text-substrate-gray-300 mb-1">
                Student
              </label>
              <select
                id="studentId"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                required
                disabled={isActionPending}
                className="w-full bg-substrate-gray-900 border border-substrate-gray-700 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-polkadot-pink focus:border-polkadot-pink disabled:opacity-50"
              >
                <option value="" disabled>Select a student</option>
                {studentAccounts.map(acc => (
                  <option key={acc.address} value={acc.address}>{acc.name} - {acc.address.substring(0,12)}...</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="degreeHash" className="block text-sm font-medium text-substrate-gray-300 mb-1">
                Degree Hash
              </label>
              <input
                type="text"
                id="degreeHash"
                value={degreeHash}
                onChange={(e) => setDegreeHash(e.target.value)}
                placeholder="0x..."
                required
                disabled={isActionPending}
                className="w-full bg-substrate-gray-900 border border-substrate-gray-700 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-polkadot-pink focus:border-polkadot-pink disabled:opacity-50"
              />
               <p className="text-xs text-substrate-gray-500 mt-1">A unique identifier for the degree, course, or certificate.</p>
            </div>
          </div>
          <div className="p-6 bg-substrate-gray-900/50 rounded-b-lg flex justify-end gap-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isActionPending}
              className="bg-substrate-gray-700 hover:bg-substrate-gray-600 text-white font-bold py-2 px-4 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isActionPending}
              className="bg-polkadot-pink hover:bg-opacity-90 text-white font-bold py-2 px-4 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed w-40 flex justify-center items-center"
            >
              {isActionPending ? <LoadingSpinnerIcon className="h-5 w-5" /> : 'Issue Credential'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};