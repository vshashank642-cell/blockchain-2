
import React from 'react';
import type { Account } from '../types';

interface AuthContextType {
  currentUser: Account | null;
  login: (account: Account) => void;
  logout: () => void;
}

export const AuthContext = React.createContext<AuthContextType>({
  currentUser: null,
  login: () => {},
  logout: () => {},
});
