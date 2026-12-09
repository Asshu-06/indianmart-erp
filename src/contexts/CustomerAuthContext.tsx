import React, { createContext, useContext, useState, useCallback } from 'react';
import type { CustomerUser } from '../types/shop';
import { MOCK_CUSTOMER } from '../data/shopData';

interface CustomerAuthContextValue {
  customer: CustomerUser | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, phone: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const CustomerAuthContext = createContext<CustomerAuthContextValue | null>(null);

export const CustomerAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [customer, setCustomer] = useState<CustomerUser | null>(null);

  const login = useCallback(async (email: string, _password: string): Promise<boolean> => {
    // Mock: accept any email/password combo, return demo customer
    await new Promise(r => setTimeout(r, 800));
    setCustomer({ ...MOCK_CUSTOMER, email });
    return true;
  }, []);

  const register = useCallback(async (name: string, email: string, phone: string, _password: string): Promise<boolean> => {
    await new Promise(r => setTimeout(r, 1000));
    setCustomer({
      id: `cust-${Date.now()}`,
      name, email, phone,
      createdAt: new Date().toISOString(),
    });
    return true;
  }, []);

  const logout = useCallback(() => setCustomer(null), []);

  return (
    <CustomerAuthContext.Provider value={{ customer, isLoggedIn: !!customer, login, register, logout }}>
      {children}
    </CustomerAuthContext.Provider>
  );
};

export const useCustomerAuth = (): CustomerAuthContextValue => {
  const ctx = useContext(CustomerAuthContext);
  if (!ctx) throw new Error('useCustomerAuth must be inside CustomerAuthProvider');
  return ctx;
};
