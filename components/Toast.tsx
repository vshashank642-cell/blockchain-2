import React, { useState, useEffect } from 'react';
import type { Toast as ToastType } from '../types';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { InfoIcon } from './icons/InfoIcon';
import { XCircleIcon } from './icons/XCircleIcon';

interface ToastProps extends ToastType {
  onClose: () => void;
}

const toastConfig = {
  info: {
    icon: InfoIcon,
    bg: 'bg-blue-500/10 border-blue-500/30 text-blue-300',
  },
  success: {
    icon: CheckCircleIcon,
    bg: 'bg-green-500/10 border-green-500/30 text-green-300',
  },
  error: {
    icon: XCircleIcon,
    bg: 'bg-red-500/10 border-red-500/30 text-red-300',
  },
};

export const Toast: React.FC<ToastProps> = ({ type, message, txHash, onClose }) => {
  const [isExiting, setIsExiting] = useState(false);
  const { icon: Icon, bg } = toastConfig[type];

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true);
      const exitTimer = setTimeout(onClose, 500); // Match animation duration
      return () => clearTimeout(exitTimer);
    }, 4500);

    return () => clearTimeout(timer);
  }, [onClose]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(onClose, 500);
  };
  
  return (
    <div
      className={`fixed bottom-5 right-5 w-full max-w-sm rounded-lg shadow-2xl border backdrop-blur-sm ${bg} ${isExiting ? 'animate-fade-out' : 'animate-slide-in-bottom'}`}
    >
      <div className="p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="ml-3 w-0 flex-1">
            <p className="text-sm font-medium text-white">{message}</p>
            {txHash && (
              <p className="mt-1 text-xs text-substrate-gray-400 font-mono truncate" title={txHash}>
                Tx: {txHash}
              </p>
            )}
          </div>
          <div className="ml-4 flex flex-shrink-0">
            <button
              className="inline-flex rounded-md text-substrate-gray-400 hover:text-white focus:outline-none"
              onClick={handleClose}
            >
              <span className="sr-only">Close</span>
              <XCircleIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
