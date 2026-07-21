import { useState, useEffect } from 'react';
import { Store, Award, TrendingUp, ShieldCheck, LogOut, ChevronRight, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getSellerProfile } from '../../api';
import { useAuth } from '../../context/AuthContext';
import SellerLayout from '../../components/SellerLayout';
import toast from 'react-hot-toast';

// SellerProfileSerializer fields:
// id, license_number, shop_name, address, approval_status,
// compliance_score, reward_points, government_rating,
// today_sales_count, verified_customers_count, rejected_purchases_count

export default function SellerProfile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    getSellerProfile()
      .then(({ data }) => setProfile(data))
      .catch(() => {});
  }, []);

  const handleLogout = () => {
    logout();
    toast.success('Logged out');
    navigate('/login');
  };

  const compliance = profile?.compliance_score || 0;
  const compColor = compliance >= 80 ? '#2E7D32' : compliance >= 50 ? '#F57F17' : '#C62828';

  return (
    <SellerLayout>
      <div className="p-4 space-y-4">
        {/* Shop card */}
        <div className="bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] rounded-2xl p-5 text-white shadow-md">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
              <Store size={32} className="text-white" />
            </div>
            <div>
              <div className="font-bold text-lg">{profile?.shop_name || '—'}</div>
              <div className="text-green-200 text-sm">{user?.full_name || '—'}</div>
              <div className="text-green-200 text-xs mt-1 capitalize">
                Status: {profile?.approval_status || '—'}
              </div>
            </div>
          </div>
        </div>

        {/* Scores */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
            <div className="text-xs text-gray-500 mb-1">Compliance Score</div>
            <div className="text-3xl font-bold" style={{ color: compColor }}>{compliance}%</div>
            <div className="mt-2 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{ width: `${compliance}%`, background: compColor }}
              />
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
            <div className="text-xs text-gray-500 mb-1">Reward Points</div>
            <div className="text-3xl font-bold text-[#2E7D32]">{profile?.reward_points || 0}</div>
            <div className="flex justify-center items-center gap-1 mt-1">
              <Star size={12} fill="#2E7D32" className="text-[#2E7D32]" />
              <span className="text-xs text-gray-400">
                Rating: {profile?.government_rating ?? '—'}★
              </span>
            </div>
          </div>
        </div>

        {/* Shop info */}
        <div className="bg-white rounded-2xl p-4 shadow-sm space-y-3">
          <div className="text-sm font-semibold text-gray-700">Shop Information</div>
          {[
            { label: 'Shop Name',       value: profile?.shop_name },
            { label: 'License Number',  value: profile?.license_number },
            { label: 'Address',         value: profile?.address || '—' },
            { label: 'Approval Status', value: profile?.approval_status },
            { label: 'Phone',           value: user?.phone || '—' },
            { label: 'Email',           value: user?.email || '—' },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0"
            >
              <span className="text-sm text-gray-500">{label}</span>
              <span className="text-sm font-medium text-gray-800 capitalize">{value || '—'}</span>
            </div>
          ))}
        </div>

        {/* Sales stats — profile endpoint uses _count suffixes */}
        {profile && (
          <div className="bg-white rounded-2xl p-4 shadow-sm space-y-3">
            <div className="text-sm font-semibold text-gray-700">Sales Statistics</div>
            {[
              { label: 'Today\'s Sales',        value: profile.today_sales_count ?? 0 },
              { label: 'Verified Customers',    value: profile.verified_customers_count ?? 0 },
              { label: 'Rejected Purchases',    value: profile.rejected_purchases_count ?? 0 },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0"
              >
                <span className="text-sm text-gray-500">{label}</span>
                <span className="text-sm font-semibold text-[#1B5E20]">{value}</span>
              </div>
            ))}
          </div>
        )}

        {/* Achievements */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="text-sm font-semibold text-gray-700 mb-3">Achievements</div>
          <div className="flex gap-3 flex-wrap">
            {compliance >= 90 && (
              <div className="bg-[#E8F5E9] text-[#2E7D32] text-xs font-semibold px-3 py-1.5 rounded-full">
                🏆 Responsible Seller
              </div>
            )}
            {(profile?.reward_points || 0) >= 1000 && (
              <div className="bg-[#DCEDC8] text-[#1B5E20] text-xs font-semibold px-3 py-1.5 rounded-full">
                ⭐ 1000+ Points
              </div>
            )}
            <div className="bg-gray-100 text-gray-500 text-xs font-semibold px-3 py-1.5 rounded-full">
              🌿 Verified Seller
            </div>
          </div>
        </div>

        {/* Menu */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {[
            { icon: Award,       label: 'My Rewards',         sub: `${profile?.reward_points || 0} points` },
            { icon: TrendingUp,  label: 'Compliance History',  sub: `Current: ${compliance}%` },
            { icon: ShieldCheck, label: 'License Status',      sub: `${profile?.approval_status || 'Pending'}` },
          ].map(({ icon: Icon, label, sub }, i, arr) => (
            <button
              key={label}
              className={`w-full flex items-center gap-3 p-4 hover:bg-[#F1F8F1] transition capitalize ${i < arr.length - 1 ? 'border-b border-gray-50' : ''}`}
            >
              <div className="w-9 h-9 bg-[#E8F5E9] rounded-xl flex items-center justify-center">
                <Icon size={18} className="text-[#1B5E20]" />
              </div>
              <div className="flex-1 text-left">
                <div className="text-sm font-medium text-gray-800">{label}</div>
                <div className="text-xs text-gray-400 capitalize">{sub}</div>
              </div>
              <ChevronRight size={16} className="text-gray-300" />
            </button>
          ))}
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 font-semibold py-3.5 rounded-2xl hover:bg-red-100 transition"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>
    </SellerLayout>
  );
}
