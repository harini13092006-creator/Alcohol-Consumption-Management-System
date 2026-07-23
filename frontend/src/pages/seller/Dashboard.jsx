import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, ArrowLeftRight, RefreshCw, TrendingUp, Users, XCircle, Award, ShieldCheck } from 'lucide-react';
import { getSellerDashboard } from '../../api';
import { useAuth } from '../../context/AuthContext';
import SellerLayout from '../../components/SellerLayout';

// SellerDashboardSerializer fields:
// shop_name, today_sales, verified_customers, rejected_purchases,
// compliance_score, reward_points, government_rating, approval_status

export default function SellerDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSellerDashboard()
      .then(({ data }) => setData(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const name = user?.full_name?.split(' ')[0] || 'Seller';
  const compliance = data?.compliance_score || 0;
  const compColor  = compliance >= 80 ? '#2E7D32' : compliance >= 50 ? '#FBC02D' : '#E53935';

  return (
    <SellerLayout>
      <div className="p-4 space-y-4 max-w-lg mx-auto">

        {/* ── Hero ── */}
        <div className="relative bg-gradient-to-br from-[#1B5E20] via-[#2E7D32] to-[#388E3C] rounded-3xl p-5 text-white overflow-hidden shadow-lg">
          <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-white/5" />
          <div className="absolute bottom-2 right-4 text-5xl opacity-20">🏪</div>
          <div className="text-green-300 text-xs font-semibold">Seller Portal</div>
          <div className="text-2xl font-black mt-0.5">Hello, {name}! 🏪</div>
          <div className="text-green-200 text-sm mt-0.5">{data?.shop_name || '—'}</div>
          <div className="flex flex-wrap gap-2 mt-3">
            <span className="text-xs px-2.5 py-1 rounded-full bg-white/15 font-semibold capitalize">
              ✅ {data?.approval_status || 'Pending'}
            </span>
            {data?.government_rating != null && (
              <span className="text-xs px-2.5 py-1 rounded-full bg-white/15 font-semibold">
                ⭐ Rating: {data.government_rating}
              </span>
            )}
          </div>
        </div>

        {/* ── Compliance strip ── */}
        <div className="bg-white rounded-3xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="font-extrabold text-gray-800 text-sm">Compliance Score</div>
            <div className="text-xl font-black" style={{ color: compColor }}>{compliance}%</div>
          </div>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000"
              style={{ width: `${compliance}%`, background: `linear-gradient(to right, ${compColor}, ${compColor}99)` }}
            />
          </div>
          <div className="flex justify-between mt-1.5">
            <span className="text-xs text-gray-400">0%</span>
            <span className="text-xs font-bold" style={{ color: compColor }}>
              {compliance >= 80 ? '🏆 Excellent' : compliance >= 50 ? '👍 Good' : '⚠️ Needs Work'}
            </span>
            <span className="text-xs text-gray-400">100%</span>
          </div>
        </div>

        {/* ── Metric cards ── */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { emoji: '💰', label: "Today's Sales",      val: data?.today_sales       ?? 0, color: '#2E7D32', bg: 'from-[#E8F5E9] to-[#C8E6C9]' },
            { emoji: '✅', label: 'Verified Customers', val: data?.verified_customers ?? 0, color: '#1565C0', bg: 'from-[#E3F2FD] to-[#BBDEFB]' },
            { emoji: '❌', label: 'Rejected Today',     val: data?.rejected_purchases ?? 0, color: '#C62828', bg: 'from-[#FFEBEE] to-[#FFCDD2]' },
            { emoji: '🏆', label: 'Reward Points',      val: data?.reward_points      ?? 0, color: '#E65100', bg: 'from-[#FFF9C4] to-[#FFF59D]' },
          ].map(({ emoji, label, val, color, bg }) => (
            <div key={label} className={`bg-gradient-to-br ${bg} rounded-2xl p-4 shadow-sm`}>
              <div className="text-2xl mb-2">{emoji}</div>
              <div className="text-2xl font-black" style={{ color }}>{val}</div>
              <div className="text-xs text-gray-600 font-semibold mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        {/* ── Action buttons ── */}
        <div>
          <div className="text-sm font-extrabold text-gray-700 mb-3">Actions</div>
          <div className="space-y-2.5">
            <button
              onClick={() => navigate('/seller/new-purchase')}
              className="w-full flex items-center gap-4 bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] text-white rounded-2xl p-4 shadow-md hover:shadow-lg active:scale-95 transition"
            >
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <PlusCircle size={22} />
              </div>
              <div className="text-left">
                <div className="font-bold">New Sale</div>
                <div className="text-white/70 text-xs">Verify buyer & record purchase</div>
              </div>
            </button>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { icon: ArrowLeftRight, label: 'Transactions', sub: 'All records',          to: '/seller/transactions', color: '#1565C0', bg: '#E3F2FD' },
                { icon: ShieldCheck,    label: 'Compliance',   sub: `Score: ${compliance}%`, to: '/seller/profile',      color: '#2E7D32', bg: '#E8F5E9' },
              ].map(({ icon: Icon, label, sub, to, color, bg }) => (
                <button
                  key={label}
                  onClick={() => navigate(to)}
                  className="flex items-center gap-3 bg-white rounded-2xl p-3.5 shadow-sm hover:shadow-md active:scale-95 transition"
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: bg }}>
                    <Icon size={18} style={{ color }} />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-sm text-gray-800">{label}</div>
                    <div className="text-xs text-gray-400">{sub}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {loading && (
          <div className="flex justify-center py-4">
            <RefreshCw size={20} className="animate-spin text-[#2E7D32]" />
          </div>
        )}
      </div>
    </SellerLayout>
  );
}
