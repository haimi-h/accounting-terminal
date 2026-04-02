import React from 'react';
import { Menu as MenuIcon, LogOut } from 'lucide-react';
import { useLedger } from '../../context/LedgerContext';
import { useUser } from '../../context/UserContext';
import { translations } from '../../i18n/translations';

interface HeaderProps {
  onSearch?: (term: string) => void;
  searchTerm?: string;
}

const Header: React.FC<HeaderProps> = ({ onSearch, searchTerm = '' }) => {
  const { language, activeTab, profile, setActiveTab } = useLedger();
  const { user, logout, isManager } = useUser();
  const t = translations[language] || translations['en'] || {};

  const titles: Record<string, string> = {
    'general-table': 'General Table',
    'money-flow': t.moneyFlow,
    'bills': t.bills,
    'tax': t.tax,
    'contact': t.contact,
    'activity-management': 'Activity Management',
    'payroll-management': 'Payroll Management',
    'inventory': 'Inventory',
    'activity-creation': 'Project Creativity',
    'chat': 'Chat & Communication'
  };

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '10px',
      padding: '5px 10px',
      background: 'transparent',
    }}>
      <div>
        <div style={{ fontSize: '10px', fontWeight: 800, color: '#94A3B8', letterSpacing: '1px', textTransform: 'uppercase' }}>
          {profile?.name || 'ABYSSINIA TERMINAL'}
        </div>
        <div className="flex items-center gap-3">
          <h1 style={{ margin: 0, fontSize: '26px', fontWeight: 900, color: '#1E293B', letterSpacing: '-0.5px' }}>
            {titles[activeTab] || 'Dashboard'}
          </h1>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>

        {/* User info badge */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: '#F1F5F9',
          padding: '8px 14px',
          borderRadius: '10px',
          fontSize: '13px',
          color: '#475569',
        }}>
          <div style={{
            width: '26px',
            height: '26px',
            borderRadius: '50%',
            background: isManager ? '#2563EB' : '#64748B',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '11px',
            fontWeight: 700,
          }}>
            {user?.email?.charAt(0).toUpperCase()}
          </div>
          <span style={{ fontWeight: 600 }}>{user?.email?.split('@')[0]}</span>
          <span style={{
            fontSize: '10px',
            fontWeight: 700,
            padding: '2px 8px',
            borderRadius: '20px',
            background: isManager ? '#DBEAFE' : '#F1F5F9',
            color: isManager ? '#2563EB' : '#64748B',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}>
            {isManager ? 'Manager' : 'Worker'}
          </span>
        </div>

        {/* Command Panel button */}
        <button
          onClick={() => setActiveTab('general-table')}
          className="hover:bg-slate-800 hover:scale-105 hover:shadow-lg transition-all duration-200"
          style={{
            background: '#1E293B',
            color: 'white',
            border: 'none',
            padding: '12px 24px',
            borderRadius: '12px',
            fontWeight: 700,
            fontSize: '14px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
          }}>
          <MenuIcon size={18} />
          {t.cmdPanel}
        </button>

        {/* Logout button */}
        <button
          onClick={handleLogout}
          title="Logout"
          style={{
            background: '#FEF2F2',
            color: '#DC2626',
            border: '1px solid #FECACA',
            padding: '12px',
            borderRadius: '12px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLButtonElement).style.background = '#DC2626';
            (e.currentTarget as HTMLButtonElement).style.color = 'white';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLButtonElement).style.background = '#FEF2F2';
            (e.currentTarget as HTMLButtonElement).style.color = '#DC2626';
          }}
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
};

export default Header;