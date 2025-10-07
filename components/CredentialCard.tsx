import React, { useContext, useMemo, useState } from 'react';
import type { Credential } from '../types';
import { UserRole } from '../types';
import { AuthContext } from '../contexts/AuthContext';
import { MOCK_ACCOUNTS } from '../constants';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { XCircleIcon } from './icons/XCircleIcon';
import { AcademicCapIcon } from './icons/AcademicCapIcon';
import { AISummaryModal } from './AISummaryModal';
import { SparklesIcon } from './icons/SparklesIcon';


interface CredentialCardProps {
  credential: Credential;
  onRevoke: (credentialId: string) => void;
  isActionPending: boolean;
}

export const CredentialCard: React.FC<CredentialCardProps> = ({ credential, onRevoke, isActionPending }) => {
  const { currentUser } = useContext(AuthContext);
  const [isSummaryModalOpen, setSummaryModalOpen] = useState(false);

  const student = useMemo(() => MOCK_ACCOUNTS.find(a => a.address === credential.studentId), [credential.studentId]);
  const issuer = useMemo(() => MOCK_ACCOUNTS.find(a => a.address === credential.issuer), [credential.issuer]);

  const canRevoke = currentUser?.role === UserRole.Institution && currentUser.address === credential.issuer && !credential.revoked;

  const handleRevoke = () => {
    if (window.confirm('Are you sure you want to revoke this credential? This action will be submitted to the blockchain.')) {
      onRevoke(credential.id);
    }
  };
  
  return (
    <>
      <div className="bg-substrate-gray-800 rounded-lg border border-substrate-gray-700 shadow-lg p-5 flex flex-col justify-between hover:border-polkadot-pink/50 transition-all duration-300 transform hover:-translate-y-1 animate-slide-up">
        <div>
          <div className="flex justify-between items-start mb-3">
             <AcademicCapIcon className="h-10 w-10 text-substrate-gray-400 bg-substrate-gray-900 p-2 rounded-lg" />
            {credential.revoked ? (
              <span className="flex items-center text-xs font-semibold px-2 py-1 bg-red-500/10 text-red-400 border border-red-500/30 rounded-full">
                <XCircleIcon className="h-4 w-4 mr-1" />
                Revoked
              </span>
            ) : (
              <span className="flex items-center text-xs font-semibold px-2 py-1 bg-green-500/10 text-green-400 border border-green-500/30 rounded-full">
                <CheckCircleIcon className="h-4 w-4 mr-1" />
                Active
              </span>
            )}
          </div>
          <div className="mb-4">
            <p className="text-sm text-substrate-gray-400">Student</p>
            <p className="font-semibold text-white truncate" title={student?.address}>{student?.name || 'Unknown'}</p>
          </div>
          <div className="mb-4">
            <p className="text-sm text-substrate-gray-400">Issuer</p>
            <p className="font-semibold text-white truncate" title={issuer?.address}>{issuer?.name || 'Unknown'}</p>
          </div>
          <div className="mb-4">
            <p className="text-sm text-substrate-gray-400">Degree Hash</p>
            <p className="font-mono text-xs text-substrate-gray-300 truncate" title={credential.degreeHash}>{credential.degreeHash}</p>
          </div>
          <p className="text-xs text-substrate-gray-500">
            Issued on {new Date(credential.timestamp).toLocaleDateString()}
          </p>
        </div>
        <div className="mt-5 pt-4 border-t border-substrate-gray-700 flex items-center justify-center gap-2">
            <button
              onClick={() => setSummaryModalOpen(true)}
              className="w-full bg-substrate-gray-700 hover:bg-substrate-blue text-white text-sm font-semibold py-2 px-4 rounded-md transition-colors flex items-center justify-center gap-2"
            >
              <SparklesIcon className="h-4 w-4"/>
              AI Summary
            </button>
          {canRevoke && (
            <button
              onClick={handleRevoke}
              disabled={isActionPending}
              className="w-full bg-red-900/50 hover:bg-red-800/60 text-red-300 text-sm font-semibold py-2 px-4 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Revoke
            </button>
          )}
        </div>
      </div>
      {isSummaryModalOpen && student && issuer && (
          <AISummaryModal 
            credential={credential} 
            student={student} 
            issuer={issuer} 
            onClose={() => setSummaryModalOpen(false)} 
          />
      )}
    </>
  );
};