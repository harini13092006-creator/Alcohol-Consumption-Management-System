import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight, Bell, User, LogOut, Leaf, PlusCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const navItems = [
  { to: '/seller/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/seller/new-purchase', icon: PlusCircle, label: 'New Sale' },
  { to: '/seller/transactions', icon: ArrowLeftRight, label: 'Transactions' },
  { to: '/seller/notifications', icon: Bell, label: 'Alerts' },
  { to: '/seller/profile', icon: User, label: 'Profile' },
];

export default function SellerLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#F1F8F1] flex flex-col">
      <header className="bg-[#1B5E20] text-white px-4 py-3 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <Leaf size={18} className="text-[#1B5E20]" />
          </div>
          <div>
            <div className="text-xs text-green-300 leading-none">Government of India</div>
            <div className="text-sm font-bold leading-tight">ACMRS — Seller Portal</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-green-200 hidden sm:block">{user?.full_name || user?.phone}</span>
          <button onClick={handleLogout} className="p-1.5 rounded-lg hover:bg-[#2E7D32] transition">
            <LogOut size={18} />
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pb-20">
        {children}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex shadow-lg z-50">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center py-2 gap-0.5 text-xs transition-colors ${
                isActive ? 'text-[#1B5E20] font-semibold' : 'text-gray-400 hover:text-[#4CAF50]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
