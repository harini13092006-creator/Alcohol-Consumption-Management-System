import { useState, useEffect } from 'react';
import { Search, Package, CheckCircle, XCircle, Clock } from 'lucide-react';
import { getPurchaseHistory } from '../../api';
import BuyerLayout from '../../components/BuyerLayout';

// PurchaseSerializer fields (all lowercase enums):
// id, buyer_name, shop_name, category, brand,
// volume_ml, alcohol_percent, quantity, alcohol_units,
// amount, status ('approved'|'rejected'|'pending'), status_color, created_at

const STATUS_CONFIG = {
  approved: { color: '#2E7D32', bg: '#E8F5E9', icon: CheckCircle },
  rejected: { color: '#C62828', bg: '#FFEBEE', icon: XCircle },
  pending:  { color: '#F57F17', bg: '#FFF9C4', icon: Clock },
};

function PurchaseCard({ purchase }) {
  const sc = STATUS_CONFIG[purchase.status] || STATUS_CONFIG.pending;
  const Icon = sc.icon;
  const date = new Date(purchase.created_at).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  });

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm flex gap-3">
      <div className="w-10 h-10 bg-[#E8F5E9] rounded-xl flex items-center justify-center shrink-0">
        <Package size={20} className="text-[#2E7D32]" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="text-sm font-semibold text-gray-800 capitalize">
              {purchase.brand || purchase.category || 'Alcohol Purchase'}
            </div>
            <div className="text-xs text-gray-500 mt-0.5 capitalize">
              {purchase.category} · {purchase.shop_name || 'Licensed Shop'} · {date}
            </div>
          </div>
          <div
            className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold shrink-0 capitalize"
            style={{ color: sc.color, background: sc.bg }}
          >
            <Icon size={11} />
            {purchase.status}
          </div>
        </div>
        <div className="flex gap-3 mt-2 flex-wrap">
          <div className="text-xs text-gray-500">
            Units: <span className="font-semibold text-[#2E7D32]">{Number(purchase.alcohol_units || 0).toFixed(2)}</span>
          </div>
          {purchase.volume_ml && (
            <div className="text-xs text-gray-500">
              Vol: <span className="font-semibold">{purchase.volume_ml}ml</span>
            </div>
          )}
          {purchase.alcohol_percent && (
            <div className="text-xs text-gray-500">
              ABV: <span className="font-semibold">{purchase.alcohol_percent}%</span>
            </div>
          )}
          {purchase.amount && Number(purchase.amount) > 0 && (
            <div className="text-xs text-gray-500">
              ₹<span className="font-semibold">{purchase.amount}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const FILTER_OPTIONS = ['All', 'approved', 'rejected', 'pending'];

export default function PurchaseHistory() {
  const [purchases, setPurchases] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPurchaseHistory()
      .then(({ data }) => setPurchases(Array.isArray(data) ? data : data.results || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = purchases.filter((p) => {
    const matchSearch =
      !search ||
      (p.brand || '').toLowerCase().includes(search.toLowerCase()) ||
      (p.category || '').toLowerCase().includes(search.toLowerCase()) ||
      (p.shop_name || '').toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || p.status === filter;
    return matchSearch && matchFilter;
  });

  const totalUnits = purchases.reduce((s, p) => s + (Number(p.alcohol_units) || 0), 0);

  return (
    <BuyerLayout>
      <div className="p-4 space-y-4">
        <div>
          <h2 className="text-lg font-bold text-gray-800">Purchase History</h2>
          <p className="text-sm text-gray-500">
            {purchases.length} purchases · {totalUnits.toFixed(2)} total units
          </p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by brand, category or shop..."
            className="w-full pl-9 pr-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#2E7D32] shadow-sm"
          />
        </div>

        {/* Filter pills */}
        <div className="flex gap-2">
          {FILTER_OPTIONS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-full text-xs font-semibold capitalize transition ${
                filter === f ? 'bg-[#2E7D32] text-white' : 'bg-white text-gray-500 border border-gray-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-10">
            <div className="w-8 h-8 rounded-full border-2 border-[#2E7D32] border-t-transparent animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-10">
            <Package size={40} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No purchases found</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((p, i) => <PurchaseCard key={p.id ?? i} purchase={p} />)}
          </div>
        )}
      </div>
    </BuyerLayout>
  );
}
