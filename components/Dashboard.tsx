import React, { useContext, useState, useMemo } from 'react';
import type { Credential } from '../types';
import { UserRole } from '../types';
import { AuthContext } from '../contexts/AuthContext';
import { CredentialCard } from './CredentialCard';
import { IssueCredentialModal } from './IssueCredentialModal';
import { PlusCircleIcon } from './icons/PlusCircleIcon';
import { InfoIcon } from './icons/InfoIcon';

interface DashboardProps {
  credentials: Credential[];
  issueCredential: (newCredential: Omit<Credential, 'id' | 'timestamp'>) => void;
  revokeCredential: (credentialId: string) => void;
  isActionPending: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({ credentials, issueCredential, revokeCredential, isActionPending }) => {
  const { currentUser } = useContext(AuthContext);
  const [isIssueModalOpen, setIssueModalOpen] = useState(false);
  
  const userCredentials = useMemo(() => 
    credentials.filter(c => c.studentId === currentUser?.address), 
    [credentials, currentUser]
  );
  
  const issuedCredentials = useMemo(() => 
    credentials.filter(c => c.issuer === currentUser?.address),
    [credentials, currentUser]
  );
  
  if (!currentUser) return null;

  return (
    <div className="animate-fade-in space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Dashboard</h2>
        {currentUser.role === UserRole.Institution && (
          <button
            onClick={() => setIssueModalOpen(true)}
            disabled={isActionPending}
            className="bg-polkadot-pink hover:bg-opacity-90 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 transition-transform transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
          >
            <PlusCircleIcon className="h-5 w-5" />
            Issue Credential
          </button>
        )}
      </div>

      {/* Student View */}
      {currentUser.role === UserRole.Student && (
        <div>
          <h3 className="text-2xl font-semibold mb-4 border-b border-substrate-gray-700 pb-2">My Credentials</h3>
          {userCredentials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {userCredentials.map(cred => (
                <CredentialCard key={cred.id} credential={cred} onRevoke={revokeCredential} isActionPending={isActionPending} />
              ))}
            </div>
          ) : (
            <div className="text-center py-10 px-6 bg-substrate-gray-800 rounded-lg">
              <InfoIcon className="h-12 w-12 mx-auto text-substrate-gray-500 mb-4" />
              <p className="text-substrate-gray-400">You have not been issued any credentials yet.</p>
            </div>
          )}
        </div>
      )}

      {/* Institution View */}
      {currentUser.role === UserRole.Institution && (
         <div>
          <h3 className="text-2xl font-semibold mb-4 border-b border-substrate-gray-700 pb-2">Credentials Issued by Me</h3>
          {issuedCredentials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {issuedCredentials.map(cred => (
                <CredentialCard key={cred.id} credential={cred} onRevoke={revokeCredential} isActionPending={isActionPending}/>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 px-6 bg-substrate-gray-800 rounded-lg">
               <InfoIcon className="h-12 w-12 mx-auto text-substrate-gray-500 mb-4" />
              <p className="text-substrate-gray-400">You have not issued any credentials yet.</p>
            </div>
          )}
        </div>
      )}

      {/* Council/Other View */}
      {(currentUser.role !== UserRole.Student && currentUser.role !== UserRole.Institution) && (
        <div>
            <h3 className="text-2xl font-semibold mb-4 border-b border-substrate-gray-700 pb-2">All Network Credentials</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {credentials.map(cred => (
                    <CredentialCard key={cred.id} credential={cred} onRevoke={revokeCredential} isActionPending={isActionPending}/>
                ))}
            </div>
        </div>
      )}

      {isIssueModalOpen && (
        <IssueCredentialModal
          onClose={() => setIssueModalOpen(false)}
          onSubmit={issueCredential}
          issuerAddress={currentUser.address}
          isActionPending={isActionPending}
        />
      )}
    </div>
  );
};