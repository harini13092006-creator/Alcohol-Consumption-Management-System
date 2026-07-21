import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, Users, XCircle, Award, ShieldCheck, PlusCircle, ArrowLeftRight, RefreshCw } from 'lucide-react';
import { getSellerDashboard } from '../../api';
import { useAuth } from '../../context/AuthContext';
import SellerLayout from '../../components/SellerLayout';

// SellerDashboardSerializer fields:
// shop_name, today_sales, verified_customers, rejected_purchases,
// compliance_score, reward_points, government_rating, approval_status

function MetricCard({ icon: Icon, label, value, color = '#2E7D32', bg = '#E8F5E9', sub }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs text-gray-500 font-medium">{label}</div>
          <div className="text-2xl font-bold mt-1" style={{ color }}>{value ?? '—'}</div>
          {sub && <div className="text-xs text-gray-400 mt-0.5">{sub}</div>}
        </div>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: bg }}>
          <Icon size={20} style={{ color }} />
        </div>
      </div>
    </div>
  );
}

function ComplianceBar({ score }) {
  const pct = Math.min(score || 0, 100);
  const color = pct >= 80 ? '#2E7D32' : pct >= 50 ? '#F57F17' : '#C62828';
  const label = pct >= 80 ? 'Excellent' : pct >= 50 ? 'Good' : 'Needs Improvement';

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <div className="text-sm font-semibold text-gray-700">Compliance Score</div>
        <div className="text-sm font-bold" style={{ color }}>{pct}%</div>
      </div>
      <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-xs text-gray-400">0%</span>
        <span className="text-xs font-medium" style={{ color }}>{label}</span>
        <span className="text-xs text-gray-400">100%</span>
      </div>
    </div>
  );
}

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

  return (
    <SellerLayout>
      <div className="p-4 space-y-4">
        {/* Welcome */}
        <div className="bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] rounded-2xl p-5 text-white shadow-md">
          <div className="text-green-200 text-xs">Seller Dashboard</div>
          <div className="text-2xl font-bold mt-0.5">Hello, {name} 🏪</div>
          {/* shop_name comes from dashboard serializer */}
          <div className="text-green-200 text-sm mt-1">{data?.shop_name || '—'}</div>
          <div className="flex items-center gap-2 mt-3">
            <ShieldCheck size={14} className="text-green-300" />
            <span className="text-xs text-green-200 capitalize">
              Status: {data?.approval_status || '—'}
            </span>
            {data?.government_rating && (
              <span className="text-xs text-green-200 ml-2">
                Rating: {data.government_rating}★
              </span>
            )}
          </div>
        </div>

        {/* Compliance */}
        <ComplianceBar score={data?.compliance_score} />

        {/* Metrics — using SellerDashboardSerializer field names */}
        <div className="grid grid-cols-2 gap-3">
          <MetricCard
            icon={TrendingUp}
            label="Today's Sales"
            value={data?.today_sales ?? 0}
            sub="transactions"
          />
          <MetricCard
            icon={Users}
            label="Verified Customers"
            value={data?.verified_customers ?? 0}
            color="#1B5E20"
            bg="#C8E6C9"
          />
          <MetricCard
            icon={XCircle}
            label="Rejected Today"
            value={data?.rejected_purchases ?? 0}
            color="#C62828"
            bg="#FFEBEE"
          />
          <MetricCard
            icon={Award}
            label="Reward Points"
            value={data?.reward_points ?? 0}
            color="#388E3C"
            bg="#DCEDC8"
            sub="pts earned"
          />
        </div>

        {/* Quick actions */}
        <div>
          <div className="text-sm font-semibold text-gray-700 mb-2">Quick Actions</div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: PlusCircle,     label: 'New Sale',      to: '/seller/new-purchase',  color: '#1B5E20', bg: '#C8E6C9' },
              { icon: ArrowLeftRight, label: 'Transactions',  to: '/seller/transactions',  color: '#2E7D32', bg: '#E8F5E9' },
              { icon: Award,          label: 'My Rewards',    to: '/seller/profile',        color: '#388E3C', bg: '#DCEDC8' },
              { icon: ShieldCheck,    label: 'Compliance',    to: '/seller/profile',        color: '#1B5E20', bg: '#C8E6C9' },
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
      </div>
    </SellerLayout>
  );
}
