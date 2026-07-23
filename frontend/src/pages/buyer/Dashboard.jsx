import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { QrCode, Clock, Award, Bell, RefreshCw, TrendingUp, Droplets, Shield } from 'lucide-react';
import { getBuyerDashboard } from '../../api';
import { useAuth } from '../../context/AuthContext';
import BuyerLayout from '../../components/BuyerLayout';

// DashboardSerializer fields:
// welcome_name, today_units, weekly_units, monthly_units,
// remaining_daily_limit, remaining_monthly_limit,
// risk_level, reward_points, health_score, verification_status

const RISK = {
  low:    { emoji: '💚', label: 'Low Risk',    bar: '#4CAF50', bg: '#E8F5E9', text: '#2E7D32' },
  medium: { emoji: '🟡', label: 'Medium Risk', bar: '#FBC02D', bg: '#FFF9C4', text: '#F57F17' },
  high:   { emoji: '🔴', label: 'High Risk',   bar: '#E53935', bg: '#FFEBEE', text: '#C62828' },
};

function Arc({ pct, size = 80, stroke = 8, color }) {
  const r = (size - stroke) / 2;
  const circ = Math.PI * r; // half circle
  const offset = circ * (1 - Math.min(pct, 1));
  return (
    <svg width={size} height={size / 2 + stroke / 2} viewBox={`0 0 ${size} ${size / 2 + stroke / 2}`}>
      <path
        d={`M ${stroke / 2} ${size / 2} A ${r} ${r} 0 0 1 ${size - stroke / 2} ${size / 2}`}
        fill="none" stroke="#E8F5E9" strokeWidth={stroke} strokeLinecap="round"
      />
      <path
        d={`M ${stroke / 2} ${size / 2} A ${r} ${r} 0 0 1 ${size - stroke / 2} ${size / 2}`}
        fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"
        strokeDasharray={circ} strokeDashoffset={offset}
        style={{ transition: 'stroke-dashoffset 0.8s ease' }}
      />
    </svg>
  );
}

export default function BuyerDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBuyerDashboard()
      .then(({ data }) => setData(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const riskKey = (data?.risk_level || 'low').toLowerCase();
  const rc = RISK[riskKey] || RISK.low;

  const todayUsed = parseFloat(data?.today_units || 0);
  const todayRem  = parseFloat(data?.remaining_daily_limit || 0);
  const dailyMax  = todayUsed + todayRem || 1;
  const dailyPct  = todayUsed / dailyMax;

  const monthUsed = parseFloat(data?.monthly_units || 0);
  const monthRem  = parseFloat(data?.remaining_monthly_limit || 0);
  const monthMax  = monthUsed + monthRem || 1;
  const monthPct  = monthUsed / monthMax;

  const name = data?.welcome_name || user?.full_name?.split(' ')[0] || '…';

  return (
    <BuyerLayout>
      <div className="p-4 space-y-4 max-w-lg mx-auto">

        {/* ── Hero welcome ── */}
        <div className="relative bg-gradient-to-br from-[#1B5E20] via-[#2E7D32] to-[#43A047] rounded-3xl p-5 text-white overflow-hidden shadow-lg">
          <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-white/5" />
          <div className="absolute bottom-2 right-4 text-5xl opacity-20">🌿</div>
          <div className="text-green-300 text-xs font-semibold">Good day,</div>
          <div className="text-2xl font-black mt-0.5">Hello, {name}! 👋</div>
          <div className="flex flex-wrap gap-2 mt-3">
            <span className="text-xs px-2.5 py-1 rounded-full font-bold" style={{ background: rc.bg, color: rc.text }}>
              {rc.emoji} {rc.label}
            </span>
            {data?.health_score != null && (
              <span className="text-xs px-2.5 py-1 rounded-full bg-white/15 text-white font-semibold">
                ❤️ Health: {data.health_score}/100
              </span>
            )}
            {data?.verification_status === 'verified' && (
              <span className="text-xs px-2.5 py-1 rounded-full bg-white/15 text-white font-semibold">
                ✅ Verified
              </span>
            )}
          </div>
        </div>

        {/* ── Gauge cards ── */}
        <div className="grid grid-cols-2 gap-3">
          {/* Daily gauge */}
          <div className="bg-white rounded-3xl p-4 shadow-sm text-center">
            <div className="text-xs text-gray-400 font-semibold mb-1">Today's Usage</div>
            <div className="relative flex justify-center">
              <Arc pct={dailyPct} size={96} stroke={9}
                color={dailyPct > 0.9 ? '#E53935' : dailyPct > 0.7 ? '#FBC02D' : '#2E7D32'} />
              <div className="absolute bottom-0 text-center">
                <div className="text-lg font-black text-gray-800">{todayUsed.toFixed(1)}</div>
                <div className="text-[10px] text-gray-400">units</div>
              </div>
            </div>
            <div className="text-xs text-gray-500 mt-2">
              <span className="font-bold text-[#2E7D32]">{todayRem.toFixed(1)}</span> remaining
            </div>
          </div>

          {/* Monthly gauge */}
          <div className="bg-white rounded-3xl p-4 shadow-sm text-center">
            <div className="text-xs text-gray-400 font-semibold mb-1">Monthly Usage</div>
            <div className="relative flex justify-center">
              <Arc pct={monthPct} size={96} stroke={9}
                color={monthPct > 0.9 ? '#E53935' : monthPct > 0.7 ? '#FBC02D' : '#2E7D32'} />
              <div className="absolute bottom-0 text-center">
                <div className="text-lg font-black text-gray-800">{monthUsed.toFixed(1)}</div>
                <div className="text-[10px] text-gray-400">units</div>
              </div>
            </div>
            <div className="text-xs text-gray-500 mt-2">
              <span className="font-bold text-[#2E7D32]">{monthRem.toFixed(1)}</span> remaining
            </div>
          </div>
        </div>

        {/* ── Stats row ── */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Droplets, label: 'Weekly', val: `${parseFloat(data?.weekly_units || 0).toFixed(1)}u`, color: '#2E7D32', bg: '#E8F5E9' },
            { icon: Award,    label: 'Points',  val: data?.reward_points ?? 0,                           color: '#F57F17', bg: '#FFF9C4' },
            { icon: Shield,   label: 'Score',   val: data?.health_score ?? '—',                          color: '#1565C0', bg: '#E3F2FD' },
          ].map(({ icon: Icon, label, val, color, bg }) => (
            <div key={label} className="bg-white rounded-2xl p-3 shadow-sm text-center">
              <div className="w-8 h-8 rounded-xl mx-auto flex items-center justify-center mb-1.5" style={{ background: bg }}>
                <Icon size={16} style={{ color }} />
              </div>
              <div className="text-base font-black text-gray-800">{val}</div>
              <div className="text-[10px] text-gray-400">{label}</div>
            </div>
          ))}
        </div>

        {/* ── Quick actions ── */}
        <div>
          <div className="text-sm font-extrabold text-gray-700 mb-3">Quick Actions</div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { emoji: '📱', label: 'My QR Code',       sub: 'Show at shop',          to: '/buyer/qr',            bg: 'from-[#2E7D32] to-[#43A047]' },
              { emoji: '📋', label: 'Purchase History',  sub: 'View all records',      to: '/buyer/history',       bg: 'from-[#1565C0] to-[#1976D2]' },
              { emoji: '🔔', label: 'Notifications',     sub: 'Check alerts',          to: '/buyer/notifications', bg: 'from-[#AD1457] to-[#C2185B]' },
              { emoji: '👤', label: 'My Profile',        sub: 'Rewards & health',      to: '/buyer/profile',       bg: 'from-[#F57F17] to-[#FB8C00]' },
            ].map(({ emoji, label, sub, to, bg }) => (
              <button
                key={label}
                onClick={() => navigate(to)}
                className={`bg-gradient-to-br ${bg} rounded-2xl p-4 text-left text-white shadow-md active:scale-95 transition hover:shadow-lg`}
              >
                <div className="text-2xl mb-2">{emoji}</div>
                <div className="font-bold text-sm">{label}</div>
                <div className="text-white/70 text-xs mt-0.5">{sub}</div>
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <div className="flex justify-center py-4">
            <RefreshCw size={20} className="animate-spin text-[#2E7D32]" />
          </div>
        )}
      </div>
    </BuyerLayout>
  );
}
