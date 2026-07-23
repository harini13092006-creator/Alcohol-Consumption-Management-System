import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight, Bell, User, PlusCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/seller/dashboard',      icon: LayoutDashboard, label: 'Home' },
  { to: '/seller/new-purchase',   icon: PlusCircle,      label: 'New Sale' },
  { to: '/seller/transactions',   icon: ArrowLeftRight,  label: 'History' },
  { to: '/seller/notifications',  icon: Bell,            label: 'Alerts' },
  { to: '/seller/profile',        icon: User,            label: 'Profile' },
];

export default function SellerLayout({ children }) {
  const { user } = useAuth();
  const initials = (user?.full_name || user?.phone || 'S')
    .split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen bg-[#F5FAF5] flex flex-col">
      {/* Header */}
      <header className="bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] text-white px-4 py-3 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center shadow">
            <svg viewBox="0 0 64 64" className="w-5 h-5">
              <path d="M32 6 C32 6 12 20 12 37 C12 49 21 56 32 56 C43 56 52 49 52 37 C52 20 32 6 32 6Z" fill="#1B5E20"/>
              <path d="M32 18 C32 18 42 30 42 40 C42 46 37.5 50 32 50 C26.5 50 22 46 22 40 C22 30 32 18 32 18Z" fill="#66BB6A"/>
            </svg>
          </div>
          <div>
            <div className="text-[10px] text-green-300 leading-none">Seller Portal</div>
            <div className="text-sm font-black leading-tight tracking-wide">ACMRS</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-right hidden sm:block">
            <div className="text-xs text-green-200 leading-none">Seller</div>
            <div className="text-sm font-semibold leading-tight">{user?.full_name?.split(' ')[0] || user?.phone}</div>
          </div>
          <div className="w-9 h-9 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center text-xs font-bold">
            {initials}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto pb-24">{children}</main>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 shadow-xl z-50 pb-safe">
        <div className="flex max-w-lg mx-auto">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex-1 flex flex-col items-center pt-2 pb-2.5 gap-0.5 relative ${
                  isActive ? 'text-[#1B5E20]' : 'text-gray-400'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-[#1B5E20] rounded-b-full" />
                  )}
                  <div className={`p-1.5 rounded-xl transition-all ${isActive ? 'bg-[#E8F5E9]' : ''}`}>
                    <Icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
                  </div>
                  <span className={`text-[10px] font-semibold ${isActive ? 'text-[#1B5E20]' : 'text-gray-400'}`}>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
