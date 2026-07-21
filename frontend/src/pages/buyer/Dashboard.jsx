import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { QrCode, Clock, Award, Heart, AlertTriangle, RefreshCw } from 'lucide-react';
import { getBuyerDashboard } from '../../api';
import BuyerLayout from '../../components/BuyerLayout';

// DashboardSerializer fields:
// welcome_name, today_units, weekly_units, monthly_units,
// remaining_daily_limit, remaining_monthly_limit,
// risk_level, reward_points, health_score, verification_status

function StatCard({ label, value, unit, color = '#2E7D32' }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm flex flex-col gap-1">
      <div className="text-xs text-gray-500 font-medium">{label}</div>
      <div className="flex items-end gap-1">
        <span className="text-2xl font-bold" style={{ color }}>{value ?? '—'}</span>
        {unit && <span className="text-xs text-gray-400 mb-0.5">{unit}</span>}
      </div>
    </div>
  );
}

function CircleProgress({ value, max, label, color }) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  const r = 28;
  const circ = 2 * Math.PI * r;
  const dash = circ * (1 - pct / 100);

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative w-[72px] h-[72px]">
        <svg width="72" height="72" className="-rotate-90">
          <circle cx="36" cy="36" r={r} fill="none" stroke="#E8F5E9" strokeWidth="6" />
          <circle
            cx="36" cy="36" r={r} fill="none"
            stroke={color} strokeWidth="6"
            strokeDasharray={circ} strokeDashoffset={dash}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 0.5s ease' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-bold text-gray-700">{Math.round(pct)}%</span>
        </div>
      </div>
      <div className="text-xs text-gray-500 text-center leading-tight">{label}</div>
    </div>
  );
}

const RISK_CONFIG = {
  low: { color: '#2E7D32', bg: '#E8F5E9', icon: '✅', label: 'Low Risk' },
  medium: { color: '#F57F17', bg: '#FFF9C4', icon: '⚠️', label: 'Medium Risk' },
  high: { color: '#C62828', bg: '#FFEBEE', icon: '🚨', label: 'High Risk' },
};

export default function BuyerDashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBuyerDashboard()
      .then(({ data }) => setData(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const riskKey = (data?.risk_level || 'low').toLowerCase();
  const rc = RISK_CONFIG[riskKey] || RISK_CONFIG.low;

  // Derive daily/monthly totals for progress rings
  const todayUsed = parseFloat(data?.today_units || 0);
  const todayRemaining = parseFloat(data?.remaining_daily_limit || 0);
  const dailyTotal = todayUsed + todayRemaining;

  const monthlyUsed = parseFloat(data?.monthly_units || 0);
  const monthlyRemaining = parseFloat(data?.remaining_monthly_limit || 0);
  const monthlyTotal = monthlyUsed + monthlyRemaining;

  const weeklyUsed = parseFloat(data?.weekly_units || 0);

  return (
    <BuyerLayout>
      <div className="p-4 space-y-4">
        {/* Welcome */}
        <div className="bg-gradient-to-r from-[#2E7D32] to-[#388E3C] rounded-2xl p-5 text-white shadow-md">
          <div className="text-green-200 text-xs">Welcome back,</div>
          <div className="text-2xl font-bold mt-0.5">
            Hello, {data?.welcome_name || '…'} 👋
          </div>
          <div className="flex items-center gap-2 mt-3 flex-wrap">
            <div
              className="text-xs px-2.5 py-1 rounded-full font-semibold"
              style={{ background: rc.bg, color: rc.color }}
            >
              {rc.icon} {rc.label}
            </div>
            <div className="text-xs text-green-200">Health Score: {data?.health_score ?? '—'}</div>
          </div>
        </div>

        {/* Progress rings — daily and monthly consumption */}
        {data && (
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="text-sm font-semibold text-gray-700 mb-3">Consumption vs Limit</div>
            <div className="flex justify-around">
              <CircleProgress
                value={todayUsed}
                max={dailyTotal || 1}
                label="Daily"
                color={dailyTotal > 0 && todayUsed >= dailyTotal ? '#C62828' : '#2E7D32'}
              />
              <CircleProgress
                value={weeklyUsed}
                max={weeklyUsed > 0 ? weeklyUsed * 1.4 : 1}
                label="Weekly"
                color="#388E3C"
              />
              <CircleProgress
                value={monthlyUsed}
                max={monthlyTotal || 1}
                label="Monthly"
                color={monthlyTotal > 0 && monthlyUsed >= monthlyTotal * 0.9 ? '#C62828' : '#2E7D32'}
              />
            </div>
          </div>
        )}

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatCard
            label="Today's Units"
            value={Number(data?.today_units ?? 0).toFixed(1)}
            unit="units"
          />
          <StatCard
            label="Remaining Today"
            value={Number(data?.remaining_daily_limit ?? 0).toFixed(1)}
            unit="units"
            color="#1B5E20"
          />
          <StatCard
            label="Monthly Units"
            value={Number(data?.monthly_units ?? 0).toFixed(1)}
            unit="units"
          />
          <StatCard
            label="Reward Points"
            value={data?.reward_points ?? 0}
            unit="pts"
            color="#388E3C"
          />
        </div>

        {/* Quick actions */}
        <div>
          <div className="text-sm font-semibold text-gray-700 mb-2">Quick Actions</div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: QrCode, label: 'My QR Code', to: '/buyer/qr', color: '#2E7D32', bg: '#E8F5E9' },
              { icon: Clock, label: 'Purchase History', to: '/buyer/history', color: '#1B5E20', bg: '#C8E6C9' },
              { icon: Award, label: 'Rewards', to: '/buyer/profile', color: '#388E3C', bg: '#DCEDC8' },
              { icon: Heart, label: 'Health Tips', to: '/buyer/profile', color: '#2E7D32', bg: '#E8F5E9' },
            ].map(({ icon: Icon, label, to, color, bg }) => (
              <button
                key={label}
                onClick={() => navigate(to)}
                className="bg-white rounded-2xl p-4 shadow-sm flex flex-col items-center gap-2 hover:shadow-md transition active:scale-95"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: bg }}>
                  <Icon size={20} style={{ color }} />
                </div>
                <span className="text-xs font-medium text-gray-700 text-center">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <div className="flex justify-center py-4">
            <RefreshCw size={20} className="animate-spin text-[#2E7D32]" />
          </div>
        )}

        {!loading && !data && (
          <div className="bg-[#FFF9C4] rounded-2xl p-4 flex items-start gap-3">
            <AlertTriangle size={20} className="text-[#F57F17] shrink-0 mt-0.5" />
            <div className="text-sm text-gray-700">
              Could not load dashboard data. Make sure the backend is running and you are logged in.
            </div>
          </div>
        )}
      </div>
    </BuyerLayout>
  );
}
