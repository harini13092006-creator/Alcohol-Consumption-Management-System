import { NavLink, useNavigate } from 'react-router-dom';
import { Home, Clock, Bell, User, LogOut, Leaf } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const navItems = [
  { to: '/buyer/dashboard', icon: Home, label: 'Home' },
  { to: '/buyer/history', icon: Clock, label: 'History' },
  { to: '/buyer/notifications', icon: Bell, label: 'Alerts' },
  { to: '/buyer/profile', icon: User, label: 'Profile' },
];

export default function BuyerLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#F1F8F1] flex flex-col">
      {/* Top header */}
      <header className="bg-[#2E7D32] text-white px-4 py-3 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <Leaf size={18} className="text-[#2E7D32]" />
          </div>
          <div>
            <div className="text-xs text-green-200 leading-none">Government of India</div>
            <div className="text-sm font-bold leading-tight">ACMRS</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-green-100 hidden sm:block">{user?.full_name || user?.phone}</span>
          <button onClick={handleLogout} className="p-1.5 rounded-lg hover:bg-[#1B5E20] transition">
            <LogOut size={18} />
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto pb-20">
        {children}
      </main>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex shadow-lg z-50">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center py-2 gap-0.5 text-xs transition-colors ${
                isActive ? 'text-[#2E7D32] font-semibold' : 'text-gray-400 hover:text-[#4CAF50]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
