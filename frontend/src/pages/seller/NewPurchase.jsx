import { useState } from 'react';
import { Calculator, CheckCircle, XCircle, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { calculateUnits, createPurchase } from '../../api';
import SellerLayout from '../../components/SellerLayout';

// AlcoholProduct.Category choices (lowercase):
const CATEGORIES = ['beer', 'wine', 'whisky', 'rum', 'vodka', 'brandy', 'other'];

// Purchase.Status choices (lowercase):
// approved, rejected, pending
const STATUS_COLORS = {
  approved: { bg: '#E8F5E9', color: '#2E7D32', icon: CheckCircle, text: 'Purchase Approved' },
  rejected: { bg: '#FFEBEE', color: '#C62828', icon: XCircle,     text: 'Purchase Rejected — Limit Exceeded' },
  pending:  { bg: '#FFF9C4', color: '#F57F17', icon: null,         text: 'Purchase Pending' },
};

export default function NewPurchase() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    buyer_qr_token: '',   // backend field: buyer_qr_token
    category: '',         // backend field: category (lowercase)
    brand: '',
    volume_ml: '',
    alcohol_percent: '',  // backend field: alcohol_percent (not alcohol_percentage)
    quantity: '1',
    amount: '',
  });
  // CalculateUnitsView response: { units_per_item, total_units }
  const [calc, setCalc] = useState(null);
  // CreatePurchaseView response: PurchaseSerializer { id, status, alcohol_units, ... }
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setCalc(null);
    setResult(null);
  };

  const handleCalculate = async () => {
    if (!form.volume_ml || !form.alcohol_percent || !form.quantity) {
      return toast.error('Fill volume, alcohol %, and quantity');
    }
    setLoading(true);
    try {
      const { data } = await calculateUnits({
        volume_ml:       Number(form.volume_ml),
        alcohol_percent: Number(form.alcohol_percent), // correct field name
        quantity:        Number(form.quantity),
      });
      setCalc(data); // { units_per_item, total_units }
    } catch (e) {
      toast.error(e.response?.data?.detail || 'Calculation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!form.buyer_qr_token) return toast.error('Enter buyer QR token');
    if (!form.category)       return toast.error('Select alcohol category');
    if (!form.volume_ml || !form.alcohol_percent) return toast.error('Fill product details');
    setSubmitting(true);
    try {
      const { data } = await createPurchase({
        buyer_qr_token:  form.buyer_qr_token,   // correct field name
        category:        form.category,          // lowercase
        brand:           form.brand,
        volume_ml:       Number(form.volume_ml),
        alcohol_percent: Number(form.alcohol_percent), // correct field name
        quantity:        Number(form.quantity),
        amount:          Number(form.amount) || 0,
        approve:         true,
      });
      setResult(data); // PurchaseSerializer fields
      toast.success(`Purchase ${data.status}`);
    } catch (e) {
      toast.error(e.response?.data?.detail || 'Purchase failed');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setForm({
      buyer_qr_token: '', category: '', brand: '',
      volume_ml: '', alcohol_percent: '', quantity: '1', amount: '',
    });
    setCalc(null);
    setResult(null);
  };

  const Field = ({ label, name, type = 'text', placeholder, children }) => (
    <div>
      <label className="text-xs text-gray-500 font-medium block mb-1">{label}</label>
      {children || (
        <input
          type={type}
          value={form[name]}
          onChange={set(name)}
          placeholder={placeholder}
          className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#1B5E20] focus:ring-1 focus:ring-[#1B5E20]"
        />
      )}
    </div>
  );

  if (result) {
    const sc = STATUS_COLORS[result.status] || STATUS_COLORS.pending;
    const Icon = sc.icon || CheckCircle;
    return (
      <SellerLayout>
        <div className="p-4">
          <div className="text-center mt-8 space-y-4">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center mx-auto"
              style={{ background: sc.bg }}
            >
              <Icon size={40} style={{ color: sc.color }} />
            </div>
            <div>
              <h2 className="text-xl font-bold" style={{ color: sc.color }}>{sc.text}</h2>
              <p className="text-gray-500 text-sm mt-1">Transaction ID: #{result.id}</p>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-sm text-left space-y-2">
              {[
                { label: 'Alcohol Units', value: `${Number(result.alcohol_units || 0).toFixed(3)} units` },
                { label: 'Category',      value: result.category },
                { label: 'Brand',         value: result.brand || '—' },
                { label: 'Status',        value: result.status },
                { label: 'Amount',        value: result.amount && Number(result.amount) > 0 ? `₹${result.amount}` : '—' },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between py-2 border-b border-gray-50 last:border-0">
                  <span className="text-sm text-gray-500">{label}</span>
                  <span className="text-sm font-semibold text-gray-800 capitalize">{value}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={resetForm}
                className="flex-1 bg-[#E8F5E9] text-[#1B5E20] font-semibold py-3 rounded-xl hover:bg-[#C8E6C9] transition"
              >
                New Sale
              </button>
              <button
                onClick={() => navigate('/seller/transactions')}
                className="flex-1 bg-[#1B5E20] text-white font-semibold py-3 rounded-xl hover:bg-[#2E7D32] transition"
              >
                View Transactions
              </button>
            </div>
          </div>
        </div>
      </SellerLayout>
    );
  }

  return (
    <SellerLayout>
      <div className="p-4 space-y-4">
        <button onClick={() => navigate('/seller/dashboard')} className="flex items-center gap-2 text-[#1B5E20] font-medium">
          <ArrowLeft size={18} /> Back
        </button>
        <div>
          <h2 className="text-lg font-bold text-gray-800">New Sale</h2>
          <p className="text-sm text-gray-500">Enter buyer QR token and product details</p>
        </div>

        {/* Buyer QR */}
        <div className="bg-white rounded-2xl p-4 shadow-sm space-y-3">
          <div className="text-sm font-semibold text-[#1B5E20]">Buyer Identification</div>
          <Field label="Buyer QR Token" name="buyer_qr_token" placeholder="Paste or type buyer's QR token" />
          <p className="text-xs text-gray-400">Ask the buyer to show their QR code from the ACMRS app.</p>
        </div>

        {/* Product details */}
        <div className="bg-white rounded-2xl p-4 shadow-sm space-y-3">
          <div className="text-sm font-semibold text-[#1B5E20]">Product Details</div>
          <Field label="Alcohol Category">
            <select
              value={form.category}
              onChange={set('category')}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#1B5E20] bg-white capitalize"
            >
              <option value="">Select category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c} className="capitalize">{c.charAt(0).toUpperCase() + c.slice(1)}</option>
              ))}
            </select>
          </Field>
          <Field label="Brand Name" name="brand" placeholder="e.g. Kingfisher, Royal Stag" />
          <div className="grid grid-cols-2 gap-3">
            <Field label="Volume (ml)" name="volume_ml" type="number" placeholder="e.g. 330" />
            <Field label="Alcohol %" name="alcohol_percent" type="number" placeholder="e.g. 5.0" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Quantity" name="quantity" type="number" placeholder="1" />
            <Field label="Amount (₹)" name="amount" type="number" placeholder="Optional" />
          </div>
        </div>

        {/* Calculate */}
        <button
          onClick={handleCalculate}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-[#E8F5E9] text-[#1B5E20] font-semibold py-3 rounded-xl hover:bg-[#C8E6C9] transition disabled:opacity-60"
        >
          <Calculator size={18} />
          {loading ? 'Calculating...' : 'Calculate Alcohol Units'}
        </button>

        {/* Calculation result — fields: units_per_item, total_units */}
        {calc && (
          <div className="bg-[#E8F5E9] rounded-2xl p-4 space-y-2">
            <div className="text-sm font-semibold text-[#1B5E20]">Calculation Result</div>
            {[
              { label: 'Units per Item',  value: `${Number(calc.units_per_item || 0).toFixed(3)} units` },
              { label: 'Total Units',     value: `${Number(calc.total_units || 0).toFixed(3)} units` },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between">
                <span className="text-xs text-[#2E7D32]">{label}</span>
                <span className="text-xs font-bold text-[#1B5E20]">{value}</span>
              </div>
            ))}
          </div>
        )}

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={submitting}
          className="w-full flex items-center justify-center gap-2 bg-[#1B5E20] text-white font-bold py-3.5 rounded-xl hover:bg-[#2E7D32] transition disabled:opacity-60"
        >
          <ShoppingBag size={18} />
          {submitting ? 'Processing...' : 'Confirm Sale'}
        </button>
      </div>
    </SellerLayout>
  );
}
