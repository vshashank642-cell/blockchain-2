import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { ConnectWalletModal } from './components/ConnectWalletModal';
import { Toast } from './components/Toast';
import type { Account, Credential, Toast as ToastType } from './types';
import { MOCK_ACCOUNTS, MOCK_CREDENTIALS } from './constants';
import { AuthContext } from './contexts/AuthContext';

const generateTxHash = () => '0x' + [...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join('');

export default function App() {
  const [currentUser, setCurrentUser] = useState<Account | null>(null);
  const [isWalletModalOpen, setWalletModalOpen] = useState(false);
  const [credentials, setCredentials] = useState<Credential[]>(MOCK_CREDENTIALS);
  const [isActionPending, setActionPending] = useState(false);
  const [toast, setToast] = useState<ToastType | null>(null);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const handleConnect = useCallback((account: Account) => {
    setCurrentUser(account);
    setWalletModalOpen(false);
  }, []);

  const handleDisconnect = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const issueCredential = useCallback((newCredential: Omit<Credential, 'id' | 'timestamp'>) => {
    setActionPending(true);
    const txHash = generateTxHash();
    
    setToast({
      type: 'info',
      message: 'Submitting transaction...',
      txHash,
    });

    setTimeout(() => {
      setCredentials(prev => [
        ...prev,
        {
          ...newCredential,
          id: `cred-${Date.now()}-${Math.random()}`,
          timestamp: Date.now(),
        }
      ]);
      setToast({
        type: 'success',
        message: 'Credential issued successfully!',
        txHash,
      });
      setActionPending(false);
    }, 2500); // Simulate block time
  }, []);

  const revokeCredential = useCallback((credentialId: string) => {
    setActionPending(true);
    const txHash = generateTxHash();
    
    setToast({
      type: 'info',
      message: 'Submitting revocation...',
      txHash,
    });
    
    setTimeout(() => {
      setCredentials(prev => prev.map(c => 
        c.id === credentialId ? { ...c, revoked: true } : c
      ));
      setToast({
        type: 'success',
        message: 'Credential revoked!',
        txHash,
      });
      setActionPending(false);
    }, 2500); // Simulate block time
  }, []);

  const authContextValue = useMemo(() => ({
    currentUser,
    login: handleConnect,
    logout: handleDisconnect,
  }), [currentUser, handleConnect, handleDisconnect]);

  return (
    <AuthContext.Provider value={authContextValue}>
      <div className="min-h-screen bg-substrate-gray-900 font-sans">
        <Header onConnectWallet={() => setWalletModalOpen(true)} />
        <main className="container mx-auto px-4 py-8">
          {currentUser ? (
            <Dashboard
              credentials={credentials}
              issueCredential={issueCredential}
              revokeCredential={revokeCredential}
              isActionPending={isActionPending}
            />
          ) : (
            <div className="text-center py-20 animate-fade-in">
              <h1 className="text-4xl font-bold mb-4 text-white">Welcome to the DACV Portal</h1>
              <p className="text-xl text-substrate-gray-300 mb-8">Decentralized Academic Credential Verification on Polkadot</p>
              <button
                onClick={() => setWalletModalOpen(true)}
                className="bg-polkadot-pink hover:bg-opacity-90 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105"
              >
                Connect Wallet to Get Started
              </button>
            </div>
          )}
        </main>
        {isWalletModalOpen && (
          <ConnectWalletModal
            accounts={MOCK_ACCOUNTS}
            onConnect={handleConnect}
            onClose={() => setWalletModalOpen(false)}
          />
        )}
        {toast && <Toast {...toast} onClose={() => setToast(null)} />}
      </div>
    </AuthContext.Provider>
  );
}