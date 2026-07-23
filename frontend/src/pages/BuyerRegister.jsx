import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, User, Phone, Mail, Calendar, CreditCard, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import { registerBuyer } from '../api';
import { useAuth } from '../context/AuthContext';

const STEPS = ['Personal', 'Identity', 'Password'];

export default function BuyerRegister() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    full_name: '', date_of_birth: '', gender: '',
    phone: '', email: '', aadhaar_number: '',
    password: '', confirm_password: '',
  });
  const [showPass, setShowPass] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    if (!acceptTerms) return toast.error('Please accept the terms');
    if (form.password !== form.confirm_password) return toast.error('Passwords do not match');
    setLoading(true);
    try {
      const { data } = await registerBuyer({ ...form, accept_terms: true });
      login({ access: data.access, refresh: data.refresh }, data.user);
      toast.success('Account created! Welcome 🎉');
      navigate('/buyer/dashboard');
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

  const InputRow = ({ icon: Icon, label, name, type = 'text', placeholder, children }) => (
    <div>
      <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5 block">{label}</label>
      {children || (
        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 focus-within:border-[#2E7D32] focus-within:ring-1 focus-within:ring-[#2E7D32] transition">
          {Icon && <Icon size={15} className="text-gray-400 shrink-0" />}
          <input
            type={type}
            value={form[name]}
            onChange={set(name)}
            placeholder={placeholder}
            className="flex-1 bg-transparent text-sm focus:outline-none text-gray-800"
          />
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5FAF5] flex flex-col">
      {/* Header */}
      <div className="relative bg-gradient-to-br from-[#1B5E20] to-[#43A047] px-4 pt-10 pb-20 overflow-hidden">
        <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/5" />
        <button onClick={() => step > 0 ? setStep(s => s - 1) : navigate(-1)}
          className="flex items-center gap-2 text-green-200 mb-5 text-sm font-medium">
          <ArrowLeft size={18} /> Back
        </button>
        <div className="text-white">
          <div className="text-green-300 text-xs font-semibold">Step {step + 1} of 3</div>
          <h1 className="text-2xl font-black mt-1">Create Buyer Account</h1>
          <p className="text-green-200 text-sm mt-0.5">Track consumption · Earn rewards</p>
        </div>
        {/* Progress bar */}
        <div className="flex gap-2 mt-5">
          {STEPS.map((s, i) => (
            <div key={s} className="flex-1 flex flex-col gap-1">
              <div className={`h-1.5 rounded-full transition-all ${i <= step ? 'bg-white' : 'bg-white/25'}`} />
              <div className={`text-[10px] font-semibold ${i <= step ? 'text-white' : 'text-green-400'}`}>{s}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Form card */}
      <div className="mx-4 -mt-10 bg-white rounded-3xl shadow-xl p-6 relative z-10 mb-6">

        {/* Step 0: Personal */}
        {step === 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#E8F5E9] rounded-xl flex items-center justify-center text-xl">👤</div>
              <div>
                <div className="font-extrabold text-gray-800">Personal Information</div>
                <div className="text-xs text-gray-400">As per your Aadhaar card</div>
              </div>
            </div>
            <InputRow icon={User} label="Full Name" name="full_name" placeholder="As per Aadhaar" />
            <div className="grid grid-cols-2 gap-3">
              <InputRow icon={Calendar} label="Date of Birth" name="date_of_birth" type="date" />
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5 block">Gender</label>
                <div className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 focus-within:border-[#2E7D32] transition">
                  <select
                    value={form.gender} onChange={set('gender')}
                    className="w-full bg-transparent text-sm focus:outline-none text-gray-800"
                  >
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </div>
            <InputRow icon={Phone} label="Mobile Number" name="phone" type="tel" placeholder="10-digit number" />
            <InputRow icon={Mail} label="Email" name="email" type="email" placeholder="Optional" />
            <button
              onClick={() => {
                if (!form.full_name || !form.date_of_birth || !form.gender || !form.phone)
                  return toast.error('Please fill required fields');
                setStep(1);
              }}
              className="w-full bg-[#2E7D32] text-white font-extrabold py-3.5 rounded-2xl hover:bg-[#1B5E20] transition active:scale-95"
            >
              Continue →
            </button>
          </div>
        )}

        {/* Step 1: Identity */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#E3F2FD] rounded-xl flex items-center justify-center text-xl">🛡️</div>
              <div>
                <div className="font-extrabold text-gray-800">Aadhaar Verification</div>
                <div className="text-xs text-gray-400">Encrypted and securely stored</div>
              </div>
            </div>
            <InputRow icon={CreditCard} label="Aadhaar Number" name="aadhaar_number" placeholder="12-digit Aadhaar" />
            <div className="bg-[#E8F5E9] rounded-2xl p-4 flex gap-3">
              <div className="text-lg shrink-0">🔒</div>
              <p className="text-xs text-[#2E7D32] leading-relaxed">
                Your Aadhaar number is encrypted using AES-256 and stored per the
                Government of India Data Protection Policy. It is never shared with third parties.
              </p>
            </div>
            <button
              onClick={() => {
                if (!form.aadhaar_number || form.aadhaar_number.length < 12)
                  return toast.error('Enter valid 12-digit Aadhaar');
                setStep(2);
              }}
              className="w-full bg-[#2E7D32] text-white font-extrabold py-3.5 rounded-2xl hover:bg-[#1B5E20] transition active:scale-95"
            >
              Continue →
            </button>
          </div>
        )}

        {/* Step 2: Password */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#FFF9C4] rounded-xl flex items-center justify-center text-xl">🔑</div>
              <div>
                <div className="font-extrabold text-gray-800">Set Your Password</div>
                <div className="text-xs text-gray-400">Minimum 8 characters</div>
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5 block">Password</label>
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 focus-within:border-[#2E7D32] focus-within:ring-1 focus-within:ring-[#2E7D32] transition">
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
            <InputRow icon={Lock} label="Confirm Password" name="confirm_password" type="password" placeholder="Re-enter password" />
            <label className="flex items-start gap-3 cursor-pointer p-3 bg-gray-50 rounded-2xl">
              <input
                type="checkbox" checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#2E7D32]"
              />
              <span className="text-xs text-gray-600 leading-relaxed">
                I agree to the <span className="text-[#2E7D32] font-bold">Terms of Service</span> and consent to my information being used for government health monitoring.
              </span>
            </label>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-[#2E7D32] text-white font-extrabold py-3.5 rounded-2xl hover:bg-[#1B5E20] transition disabled:opacity-60 flex items-center justify-center gap-2 active:scale-95"
            >
              {loading
                ? <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                : '🎉 Create Account'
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
