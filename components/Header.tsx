
import React, { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { AcademicCapIcon } from './icons/AcademicCapIcon';
import { WalletIcon } from './icons/WalletIcon';
import { LogoutIcon } from './icons/LogoutIcon';

interface HeaderProps {
  onConnectWallet: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onConnectWallet }) => {
  const { currentUser, logout } = useContext(AuthContext);

  return (
    <header className="bg-substrate-gray-800/50 backdrop-blur-sm border-b border-substrate-gray-700 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <AcademicCapIcon className="h-8 w-8 text-polkadot-pink" />
          <h1 className="text-xl font-bold text-white tracking-wider">
            DACV <span className="hidden sm:inline">Portal</span>
          </h1>
        </div>
        <div>
          {currentUser ? (
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-semibold text-white">{currentUser.name}</p>
                <p className="text-xs text-substrate-gray-400">
                  {currentUser.balance.toLocaleString()} ACAD
                </p>
              </div>
              <button
                onClick={logout}
                className="bg-substrate-gray-700 hover:bg-red-500/50 text-white p-2 rounded-full transition-colors"
                title="Disconnect"
              >
                <LogoutIcon className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <button
              onClick={onConnectWallet}
              className="bg-polkadot-pink hover:bg-opacity-90 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 transition-transform transform hover:scale-105"
            >
              <WalletIcon className="h-5 w-5" />
              Connect Wallet
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
