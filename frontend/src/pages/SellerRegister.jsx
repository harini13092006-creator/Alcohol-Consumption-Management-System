import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Store, Phone, Mail, MapPin, Hash, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import { registerSeller } from '../api';
import { useAuth } from '../context/AuthContext';

const STEPS = ['Shop', 'Contact', 'Password'];

export default function SellerRegister() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    license_number: '', shop_name: '', address: '',
    phone: '', email: '', password: '',
  });
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    if (!agreed) return toast.error('Please accept the terms');
    if (form.password !== confirmPassword) return toast.error('Passwords do not match');
    setLoading(true);
    try {
      const { data } = await registerSeller({
        license_number: form.license_number,
        shop_name: form.shop_name,
        phone: form.phone,
        email: form.email,
        address: form.address,
        password: form.password,
      });
      login({ access: data.access, refresh: data.refresh }, data.user);
      toast.success('Shop registered! 🏪');
      navigate('/seller/dashboard');
    } catch (err) {
      const errs = err.response?.data;
      const msg = errs
        ? Object.entries(errs).map(([k, v]) => `${k}: ${Array.isArray(v) ? v[0] : v}`).join('\n')
        : 'Registration failed';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const InputRow = ({ icon: Icon, label, name, type = 'text', placeholder, value, onChange }) => (
    <div>
      <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5 block">{label}</label>
      <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 focus-within:border-[#1B5E20] focus-within:ring-1 focus-within:ring-[#1B5E20] transition">
        {Icon && <Icon size={15} className="text-gray-400 shrink-0" />}
        <input
          type={type}
          value={value !== undefined ? value : form[name]}
          onChange={onChange || set(name)}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-sm focus:outline-none text-gray-800"
        />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5FAF5] flex flex-col">
      {/* Header */}
      <div className="relative bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] px-4 pt-10 pb-20 overflow-hidden">
        <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/5" />
        <button onClick={() => step > 0 ? setStep(s => s - 1) : navigate(-1)}
          className="flex items-center gap-2 text-green-200 mb-5 text-sm font-medium">
          <ArrowLeft size={18} /> Back
        </button>
        <div className="text-white">
          <div className="text-green-300 text-xs font-semibold">Step {step + 1} of 3</div>
          <h1 className="text-2xl font-black mt-1">Register Your Shop</h1>
          <p className="text-green-200 text-sm mt-0.5">Licensed seller · Sell responsibly</p>
        </div>
        <div className="flex gap-2 mt-5">
          {STEPS.map((s, i) => (
            <div key={s} className="flex-1 flex flex-col gap-1">
              <div className={`h-1.5 rounded-full transition-all ${i <= step ? 'bg-white' : 'bg-white/25'}`} />
              <div className={`text-[10px] font-semibold ${i <= step ? 'text-white' : 'text-green-400'}`}>{s}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-4 -mt-10 bg-white rounded-3xl shadow-xl p-6 relative z-10 mb-6">

        {/* Step 0: Shop */}
        {step === 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#E8F5E9] rounded-xl flex items-center justify-center text-xl">🏪</div>
              <div>
                <div className="font-extrabold text-gray-800">Shop Details</div>
                <div className="text-xs text-gray-400">Enter your licensed shop information</div>
              </div>
            </div>
            <InputRow icon={Store} label="Shop Name" name="shop_name" placeholder="Official licensed shop name" />
            <InputRow icon={Hash} label="License Number" name="license_number" placeholder="Excise dept. license number" />
            <InputRow icon={MapPin} label="Shop Address" name="address" placeholder="Full address (optional)" />
            <div className="bg-[#FFF9C4] rounded-2xl p-4 flex gap-3">
              <div className="text-lg shrink-0">⚠️</div>
              <p className="text-xs text-yellow-700 leading-relaxed">
                Your license will be verified by the excise department. Your account will be activated only after successful verification.
              </p>
            </div>
            <button
              onClick={() => {
                if (!form.shop_name || !form.license_number) return toast.error('Shop name and license are required');
                setStep(1);
              }}
              className="w-full bg-[#1B5E20] text-white font-extrabold py-3.5 rounded-2xl hover:bg-[#2E7D32] transition active:scale-95"
            >
              Continue →
            </button>
          </div>
        )}

        {/* Step 1: Contact */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#E3F2FD] rounded-xl flex items-center justify-center text-xl">📞</div>
              <div>
                <div className="font-extrabold text-gray-800">Contact Details</div>
                <div className="text-xs text-gray-400">For government notifications</div>
              </div>
            </div>
            <InputRow icon={Phone} label="Mobile Number" name="phone" type="tel" placeholder="10-digit (optional)" />
            <InputRow icon={Mail} label="Email Address" name="email" type="email" placeholder="Business email (optional)" />
            <div className="bg-[#E8F5E9] rounded-2xl p-4 flex gap-3">
              <div className="text-lg shrink-0">📬</div>
              <p className="text-xs text-[#2E7D32] leading-relaxed">
                You'll receive compliance alerts, purchase notifications and government updates on these contact details.
              </p>
            </div>
            <button
              onClick={() => setStep(2)}
              className="w-full bg-[#1B5E20] text-white font-extrabold py-3.5 rounded-2xl hover:bg-[#2E7D32] transition active:scale-95"
            >
              Continue →
            </button>
          </div>
        )}

        {/* Step 2: Password */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#FCE4EC] rounded-xl flex items-center justify-center text-xl">🔑</div>
              <div>
                <div className="font-extrabold text-gray-800">Set Password</div>
                <div className="text-xs text-gray-400">Minimum 8 characters</div>
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5 block">Password</label>
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 focus-within:border-[#1B5E20] focus-within:ring-1 focus-within:ring-[#1B5E20] transition">
                <Lock size={15} className="text-gray-400 shrink-0" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={form.password} onChange={set('password')}
                  placeholder="Min 8 characters"
                  className="flex-1 bg-transparent text-sm focus:outline-none text-gray-800"
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="text-gray-400">
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
            <InputRow
              icon={Lock} label="Confirm Password" type="password"
              placeholder="Re-enter password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <label className="flex items-start gap-3 cursor-pointer p-3 bg-gray-50 rounded-2xl">
              <input
                type="checkbox" checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#1B5E20]"
              />
              <span className="text-xs text-gray-600 leading-relaxed">
                I hold a valid liquor license and agree to comply with all government regulations and{' '}
                <span className="text-[#1B5E20] font-bold">Terms of Service</span>.
              </span>
            </label>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-[#1B5E20] text-white font-extrabold py-3.5 rounded-2xl hover:bg-[#2E7D32] transition disabled:opacity-60 flex items-center justify-center gap-2 active:scale-95"
            >
              {loading
                ? <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                : '🏪 Register Shop'
              }
            </button>
          </div>
        )}

        <p className="text-center text-sm text-gray-400 mt-4">
          Have an account?{' '}
          <Link to="/login" className="text-[#2E7D32] font-bold hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
}
