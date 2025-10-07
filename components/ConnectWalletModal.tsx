
import React from 'react';
import type { Account } from '../types';
import { UserRole } from '../types';

interface ConnectWalletModalProps {
  accounts: Account[];
  onConnect: (account: Account) => void;
  onClose: () => void;
}

const roleColors: Record<UserRole, string> = {
    [UserRole.Institution]: "bg-blue-500/10 text-blue-400 border-blue-500/30",
    [UserRole.Student]: "bg-green-500/10 text-green-400 border-green-500/30",
    [UserRole.Council]: "bg-purple-500/10 text-purple-400 border-purple-500/30",
    [UserRole.None]: "bg-gray-500/10 text-gray-400 border-gray-500/30",
};

export const ConnectWalletModal: React.FC<ConnectWalletModalProps> = ({ accounts, onConnect, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 animate-fade-in">
      <div className="bg-substrate-gray-800 rounded-lg shadow-xl w-full max-w-md m-4 animate-slide-up">
        <div className="p-6 border-b border-substrate-gray-700 flex justify-between items-center">
          <h2 className="text-xl font-bold">Connect Wallet</h2>
          <button onClick={onClose} className="text-substrate-gray-400 hover:text-white">&times;</button>
        </div>
        <div className="p-6">
          <p className="text-substrate-gray-300 mb-4">Select a mock account to simulate connecting to the parachain.</p>
          <div className="space-y-3">
            {accounts.map((account) => (
              <button
                key={account.address}
                onClick={() => onConnect(account)}
                className="w-full text-left p-4 bg-substrate-gray-900 hover:bg-substrate-gray-700 rounded-lg border border-substrate-gray-700 transition-all duration-200"
              >
                <div className="flex justify-between items-center">
                    <div>
                        <p className="font-semibold text-white">{account.name}</p>
                        <p className="text-xs text-substrate-gray-400 truncate">{account.address}</p>
                    </div>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full border ${roleColors[account.role]}`}>
                        {account.role}
                    </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
