import { useState, useEffect } from 'react';
import { User, ShieldCheck, ShieldX, Clock, Award, Heart, LogOut, ChevronRight, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getBuyerProfile } from '../../api';
import { useAuth } from '../../context/AuthContext';
import BuyerLayout from '../../components/BuyerLayout';
import toast from 'react-hot-toast';

// BuyerProfileSerializer fields:
// id, full_name, phone, email, aadhaar_masked, verification_status (string),
// qr_token, reward_points, health_score, risk_level,
// daily_units_consumed, weekly_units_consumed, monthly_units_consumed

const VERIFICATION_CONFIG = {
  verified: { icon: ShieldCheck, color: 'text-green-300', label: 'Aadhaar Verified' },
  pending:  { icon: Clock,       color: 'text-yellow-300', label: 'Pending Verification' },
  rejected: { icon: ShieldX,     color: 'text-red-300',    label: 'Verification Rejected' },
};

export default function BuyerProfile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    getBuyerProfile()
      .then(({ data }) => setProfile(data))
      .catch(() => {});
  }, []);

  const handleLogout = () => {
    logout();
    toast.success('Logged out');
    navigate('/login');
  };

  const verKey = (profile?.verification_status || 'pending').toLowerCase();
  const vc = VERIFICATION_CONFIG[verKey] || VERIFICATION_CONFIG.pending;
  const VIcon = vc.icon;

  const rewardLevel = (pts) => {
    if (pts >= 5000) return { level: 'Gold',   color: '#F9A825', icon: '🥇' };
    if (pts >= 2000) return { level: 'Silver',  color: '#78909C', icon: '🥈' };
    if (pts >= 500)  return { level: 'Bronze',  color: '#A1887F', icon: '🥉' };
    return { level: 'Member', color: '#2E7D32', icon: '🌿' };
  };
  const rl = rewardLevel(profile?.reward_points || 0);

  return (
    <BuyerLayout>
      <div className="p-4 space-y-4">
        {/* Profile hero card */}
        <div className="bg-gradient-to-r from-[#2E7D32] to-[#388E3C] rounded-2xl p-5 text-white">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <User size={32} className="text-white" />
            </div>
            <div>
              <div className="font-bold text-lg">{profile?.full_name || user?.full_name || '—'}</div>
              <div className="text-green-200 text-sm">{profile?.phone || user?.phone}</div>
              <div className="flex items-center gap-1 mt-1">
                <VIcon size={14} className={vc.color} />
                <span className={`text-xs ${vc.color}`}>{vc.label}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reward level */}
        {profile && (
          <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4">
            <div className="text-3xl">{rl.icon}</div>
            <div className="flex-1">
              <div className="text-xs text-gray-500">Reward Level</div>
              <div className="font-bold text-lg" style={{ color: rl.color }}>{rl.level}</div>
              <div className="flex items-center gap-1 mt-1">
                <Star size={12} fill={rl.color} style={{ color: rl.color }} />
                <span className="text-sm font-semibold text-gray-700">{profile.reward_points || 0} points</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-400">Health Score</div>
              <div className="text-2xl font-bold text-[#2E7D32]">{profile.health_score ?? '—'}</div>
              <div className="text-xs text-gray-400">/100</div>
            </div>
          </div>
        )}

        {/* Personal info */}
        <div className="bg-white rounded-2xl p-4 shadow-sm space-y-3">
          <div className="text-sm font-semibold text-gray-700">Personal Information</div>
          {[
            { label: 'Full Name',     value: profile?.full_name || user?.full_name },
            { label: 'Phone',         value: profile?.phone || user?.phone },
            { label: 'Email',         value: profile?.email || user?.email || '—' },
            { label: 'Aadhaar',       value: profile?.aadhaar_masked || '—' },
            { label: 'Verification',  value: profile?.verification_status || '—' },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
              <span className="text-sm text-gray-500">{label}</span>
              <span className="text-sm font-medium text-gray-800 capitalize">{value}</span>
            </div>
          ))}
        </div>

        {/* Alcohol stats — fields that exist in BuyerProfileSerializer */}
        {profile && (
          <div className="bg-white rounded-2xl p-4 shadow-sm space-y-3">
            <div className="text-sm font-semibold text-gray-700">Alcohol Statistics</div>
            {[
              { label: 'Daily Units Consumed',   value: `${Number(profile.daily_units_consumed   || 0).toFixed(2)} units` },
              { label: 'Weekly Units Consumed',  value: `${Number(profile.weekly_units_consumed  || 0).toFixed(2)} units` },
              { label: 'Monthly Units Consumed', value: `${Number(profile.monthly_units_consumed || 0).toFixed(2)} units` },
              { label: 'Risk Level',             value: profile.risk_level || '—' },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                <span className="text-sm text-gray-500">{label}</span>
                <span className="text-sm font-semibold text-[#2E7D32] capitalize">{value}</span>
              </div>
            ))}
          </div>
        )}

        {/* Menu */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {[
            { icon: Award,       label: 'My Rewards',            sub: `${profile?.reward_points || 0} points available` },
            { icon: Heart,       label: 'Health Tips',           sub: 'Personalised recommendations' },
            { icon: ShieldCheck, label: 'Aadhaar Verification',  sub: vc.label },
          ].map(({ icon: Icon, label, sub }, i, arr) => (
            <button
              key={label}
              className={`w-full flex items-center gap-3 p-4 hover:bg-[#F1F8F1] transition ${i < arr.length - 1 ? 'border-b border-gray-50' : ''}`}
            >
              <div className="w-9 h-9 bg-[#E8F5E9] rounded-xl flex items-center justify-center">
                <Icon size={18} className="text-[#2E7D32]" />
              </div>
              <div className="flex-1 text-left">
                <div className="text-sm font-medium text-gray-800">{label}</div>
                <div className="text-xs text-gray-400 capitalize">{sub}</div>
              </div>
              <ChevronRight size={16} className="text-gray-300" />
            </button>
          ))}
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 font-semibold py-3.5 rounded-2xl hover:bg-red-100 transition"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </BuyerLayout>
  );
}
