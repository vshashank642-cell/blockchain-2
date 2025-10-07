
import React, { useState, useEffect } from 'react';
import type { Credential, Account } from '../types';
import { generateCredentialSummary } from '../services/geminiService';
import { SparklesIcon } from './icons/SparklesIcon';

interface AISummaryModalProps {
  credential: Credential;
  student: Account;
  issuer: Account;
  onClose: () => void;
}

export const AISummaryModal: React.FC<AISummaryModalProps> = ({ credential, student, issuer, onClose }) => {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        setIsLoading(true);
        setError('');
        const result = await generateCredentialSummary(credential, student, issuer);
        setSummary(result);
      } catch (err) {
        setError('Failed to generate summary.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchSummary();
  }, [credential, student, issuer]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 animate-fade-in">
      <div className="bg-substrate-gray-800 rounded-lg shadow-xl w-full max-w-2xl m-4 animate-slide-up">
        <div className="p-6 border-b border-substrate-gray-700 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <SparklesIcon className="h-6 w-6 text-polkadot-pink" />
            <h2 className="text-xl font-bold">AI-Generated Summary</h2>
          </div>
          <button onClick={onClose} className="text-substrate-gray-400 hover:text-white text-2xl">&times;</button>
        </div>
        <div className="p-6 min-h-[150px]">
          {isLoading && (
            <div className="flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-polkadot-pink"></div>
                <p className="ml-3 text-substrate-gray-300">Generating summary...</p>
            </div>
          )}
          {error && <p className="text-red-400">{error}</p>}
          {!isLoading && !error && (
            <p className="text-substrate-gray-200 leading-relaxed">{summary}</p>
          )}
        </div>
         <div className="p-4 bg-substrate-gray-900/50 rounded-b-lg text-right">
            <p className="text-xs text-substrate-gray-500">Powered by Google Gemini</p>
        </div>
      </div>
    </div>
  );
};
