import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Transaction, Lang, CompanyProfile, DocFile } from '../types/index';
import { transactionService } from '../services/transaction.service';

interface LedgerContextType {
  transactions: Transaction[];
  setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>;
  addTransaction: (transaction: Transaction) => void;
  deleteTransaction: (id: string) => void;
  language: Lang;
  setLanguage: (lang: Lang) => void;
  profile: CompanyProfile;
  setProfile: React.Dispatch<React.SetStateAction<CompanyProfile>>;
  docs: DocFile[];
  setDocs: React.Dispatch<React.SetStateAction<DocFile[]>>;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isLoadingTransactions: boolean;
  summary: {
    totalIncome: number;
    totalExpense: number;
    balance: number;
    count: number;
  };
  refetchTransactions: () => void;
}

const LedgerContext = createContext<LedgerContextType | undefined>(undefined);

const initialProfile: CompanyProfile = {
  initial: 'A.',
  name: 'Abyssinia Terminal',
  address: 'Addis Ababa, Bole Sub-city, Woreda 03',
  tag: 'HQ',
  tin: 'PENDING',
  phone: '+251 911 234 567'
};

const initialDocs: DocFile[] = [];

export const LedgerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [language, setLanguage] = useState<Lang>('en');
  const [profile, setProfile] = useState<CompanyProfile>(initialProfile);
  const [docs, setDocs] = useState<DocFile[]>(initialDocs);
  const [activeTab, setActiveTab] = useState('general-table');
  const [isLoadingTransactions, setIsLoadingTransactions] = useState(false);
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
    count: 0,
  });

  const fetchTransactions = async () => {
    const token = localStorage.getItem('token');
    if (!token) return;

    setIsLoadingTransactions(true);
    try {
      const result = await transactionService.getAll();
      // Map backend shape to frontend Transaction type
      const mapped = result.transactions.map(t => ({
        id: t.id,
        date: new Date(t.date),
        source: t.source as 'Telebirr' | 'CBE' | 'Cash',
        item_name: t.item_name,
        motif: t.motif,
        amount: t.type === 'EXPENSE' ? -Math.abs(t.amount) : Math.abs(t.amount),
        type: t.type as 'INCOME' | 'EXPENSE',
        receipt_hash: t.receipt_hash,
        has_file: t.has_file,
        file_type: t.file_type as 'PDF' | 'JPG' | undefined,
      }));
      setTransactions(mapped);
      setSummary(result.summary);
    } catch (err) {
      console.error('Failed to fetch transactions:', err);
    } finally {
      setIsLoadingTransactions(false);
    }
  };

  // Fetch on mount if token exists
  useEffect(() => {
    fetchTransactions();
  }, []);

  const addTransaction = async (transaction: Transaction) => {
    const token = localStorage.getItem('token');
    if (!token) {
      setTransactions(prev => [transaction, ...prev]);
      return;
    }
    try {
      await transactionService.create({
        date: transaction.date instanceof Date
          ? transaction.date.toISOString()
          : transaction.date,
        source: transaction.source,
        item_name: transaction.item_name,
        motif: transaction.motif,
        amount: Math.abs(transaction.amount),
        type: transaction.type,
        vat_applicable: false,
      });
      await fetchTransactions();
    } catch (err) {
      console.error('Failed to add transaction:', err);
      setTransactions(prev => [transaction, ...prev]);
    }
  };

  const deleteTransaction = async (id: string) => {
    const token = localStorage.getItem('token');
    if (!token) {
      setTransactions(prev => prev.filter(t => t.id !== id));
      return;
    }
    try {
      await transactionService.delete(id);
      setTransactions(prev => prev.filter(t => t.id !== id));
      setSummary(prev => ({ ...prev, count: prev.count - 1 }));
    } catch (err) {
      console.error('Failed to delete transaction:', err);
    }
  };

  return (
    <LedgerContext.Provider value={{
      transactions,
      setTransactions,
      addTransaction,
      deleteTransaction,
      language,
      setLanguage,
      profile,
      setProfile,
      docs,
      setDocs,
      activeTab,
      setActiveTab,
      isLoadingTransactions,
      summary,
      refetchTransactions: fetchTransactions,
    }}>
      {children}
    </LedgerContext.Provider>
  );
};

export const useLedger = () => {
  const context = useContext(LedgerContext);
  if (context === undefined) {
    throw new Error('useLedger must be used within a LedgerProvider');
  }
  return context;
};