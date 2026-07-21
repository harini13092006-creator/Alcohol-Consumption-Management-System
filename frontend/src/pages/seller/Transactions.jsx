import { useState, useEffect } from 'react';
import { Search, ArrowLeftRight, CheckCircle, XCircle, Clock } from 'lucide-react';
import { getTransactions } from '../../api';
import SellerLayout from '../../components/SellerLayout';

// PurchaseSerializer fields (lowercase status enums):
// id, buyer_name, shop_name, category, brand,
// volume_ml, alcohol_percent, quantity, alcohol_units,
// amount, status ('approved'|'rejected'|'pending'), status_color, created_at

const STATUS_CONFIG = {
  approved: { color: '#2E7D32', bg: '#E8F5E9', icon: CheckCircle },
  rejected: { color: '#C62828', bg: '#FFEBEE', icon: XCircle },
  pending:  { color: '#F57F17', bg: '#FFF9C4', icon: Clock },
};

function TxCard({ tx }) {
  const sc = STATUS_CONFIG[tx.status] || STATUS_CONFIG.pending;
  const Icon = sc.icon;
  const date = new Date(tx.created_at).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
  });

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <div className="text-sm font-semibold text-gray-800 capitalize">
            {tx.brand || tx.category || 'Alcohol'} {tx.category ? `· ${tx.category}` : ''}
          </div>
          <div className="text-xs text-gray-500 mt-0.5">
            {tx.buyer_name || 'Buyer'} · {date}
          </div>
        </div>
        <div
          className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold shrink-0 capitalize"
          style={{ color: sc.color, background: sc.bg }}
        >
          <Icon size={11} />
          {tx.status}
        </div>
      </div>
      <div className="flex gap-4 text-xs text-gray-500 flex-wrap">
        <span>Units: <strong className="text-[#1B5E20]">{Number(tx.alcohol_units || 0).toFixed(2)}</strong></span>
        {tx.volume_ml && <span>Vol: <strong>{tx.volume_ml}ml</strong></span>}
        {tx.alcohol_percent && <span>ABV: <strong>{tx.alcohol_percent}%</strong></span>}
        {tx.amount && Number(tx.amount) > 0 && <span>₹<strong>{tx.amount}</strong></span>}
      </div>
    </div>
  );
}

const FILTER_OPTIONS = ['All', 'approved', 'rejected', 'pending'];

export default function SellerTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTransactions()
      .then(({ data }) => setTransactions(Array.isArray(data) ? data : data.results || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = transactions.filter((tx) => {
    const matchSearch =
      !search ||
      (tx.category || '').toLowerCase().includes(search.toLowerCase()) ||
      (tx.brand    || '').toLowerCase().includes(search.toLowerCase()) ||
      (tx.buyer_name || '').toLowerCase().includes(search.toLowerCase());
    return (filter === 'All' || tx.status === filter) && matchSearch;
  });

  const totalUnits = transactions.reduce((s, t) => s + (Number(t.alcohol_units) || 0), 0);
  const totalAmount = transactions.reduce((s, t) => s + (Number(t.amount) || 0), 0);

  return (
    <SellerLayout>
      <div className="p-4 space-y-4">
        <div>
          <h2 className="text-lg font-bold text-gray-800">Transaction History</h2>
          <p className="text-sm text-gray-500">
            {transactions.length} sales · {totalUnits.toFixed(2)} units · ₹{totalAmount.toFixed(0)}
          </p>
        </div>

        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by brand, category or buyer..."
            className="w-full pl-9 pr-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#1B5E20] shadow-sm"
          />
        </div>

        <div className="flex gap-2">
          {FILTER_OPTIONS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-full text-xs font-semibold capitalize transition ${
                filter === f ? 'bg-[#1B5E20] text-white' : 'bg-white text-gray-500 border border-gray-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-10">
            <div className="w-8 h-8 rounded-full border-2 border-[#1B5E20] border-t-transparent animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-10">
            <ArrowLeftRight size={40} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No transactions found</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((tx, i) => <TxCard key={tx.id ?? i} tx={tx} />)}
          </div>
        )}
      </div>
    </SellerLayout>
  );
}
