import { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Phone, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { sendOTP, verifyOTP, loginPassword } from '../api';
import { useAuth } from '../context/AuthContext';

const ROLES = [
  { label: '🧍 Buyer',      value: 'buyer' },
  { label: '🏪 Seller',     value: 'seller' },
  { label: '🏛️ Government', value: 'government' },
];

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [mode, setMode] = useState('otp');
  const [role, setRole] = useState('buyer');
  const [phone, setPhone] = useState('');
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const [otpSent, setOtpSent] = useState(false);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const digitRefs = useRef([]);

  // OTP digit-box logic
  const handleDigit = (i, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...digits];
    next[i] = val;
    setDigits(next);
    if (val && i < 5) digitRefs.current[i + 1]?.focus();
  };
  const handleDigitKey = (i, e) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) digitRefs.current[i - 1]?.focus();
  };
  const otp = digits.join('');

  const handleSendOTP = async () => {
    if (!phone || phone.length < 10) return toast.error('Enter a valid 10-digit number');
    setLoading(true);
    try {
      const { data } = await sendOTP(phone);
      setOtpSent(true);
      toast.success('OTP sent to your mobile!');
      if (data.otp) toast(`🔑 Debug OTP: ${data.otp}`, { duration: 10000 });
      setTimeout(() => digitRefs.current[0]?.focus(), 100);
    } catch (e) {
      toast.error(e.response?.data?.detail || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleOTPLogin = async () => {
    if (otp.length < 6) return toast.error('Enter the 6-digit OTP');
    setLoading(true);
    try {
      const { data } = await verifyOTP(phone, otp, role);
      login({ access: data.access, refresh: data.refresh }, data.user);
      redirectByRole(role);
    } catch (e) {
      toast.error(e.response?.data?.detail || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordLogin = async () => {
    if (!identifier || !password) return toast.error('Fill all fields');
    setLoading(true);
    try {
      const { data } = await loginPassword(identifier, password, role);
      login({ access: data.access, refresh: data.refresh }, data.user);
      redirectByRole(role);
    } catch (e) {
      toast.error(e.response?.data?.detail || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  const redirectByRole = (r) => {
    if (r === 'buyer') navigate('/buyer/dashboard');
    else if (r === 'seller') navigate('/seller/dashboard');
    else navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#F5FAF5] flex flex-col">

      {/* ── Header ── */}
      <div className="relative bg-gradient-to-br from-[#1B5E20] to-[#43A047] px-6 pt-12 pb-20 text-center overflow-hidden">
        <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/5" />
        <div className="absolute bottom-4 -left-10 w-32 h-32 rounded-full bg-white/5" />
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white shadow-lg mb-3">
          <svg viewBox="0 0 64 64" className="w-9 h-9">
            <circle cx="32" cy="32" r="30" fill="#E8F5E9"/>
            <path d="M32 10 C32 10 14 22 14 36 C14 47 22 54 32 54 C42 54 50 47 50 36 C50 22 32 10 32 10Z" fill="#2E7D32"/>
            <path d="M32 20 C32 20 40 30 40 38 C40 43 36.4 47 32 47 C27.6 47 24 43 24 38 C24 30 32 20 32 20Z" fill="#66BB6A"/>
          </svg>
        </div>
        <h1 className="text-white text-2xl font-black">ACMRS</h1>
        <p className="text-green-200 text-xs mt-1">Ministry of Health · Government of India</p>
      </div>

      {/* ── Card ── */}
      <div className="mx-4 -mt-10 bg-white rounded-3xl shadow-xl p-6 relative z-10 flex-1 mb-6">
        <h2 className="text-gray-800 text-xl font-extrabold mb-0.5">Welcome Back 👋</h2>
        <p className="text-gray-400 text-sm mb-5">Sign in to your ACMRS account</p>

        {/* Role selector */}
        <div className="flex gap-1.5 mb-5 bg-gray-100 p-1 rounded-2xl">
          {ROLES.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => setRole(value)}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${
                role === value
                  ? 'bg-[#2E7D32] text-white shadow-md'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Mode tabs */}
        <div className="flex gap-6 mb-5 border-b border-gray-100 pb-0">
          {[{ k: 'otp', t: 'OTP Login' }, { k: 'password', t: 'Password' }].map(({ k, t }) => (
            <button
              key={k}
              onClick={() => { setMode(k); setOtpSent(false); setDigits(['','','','','','']); }}
              className={`pb-3 text-sm font-bold transition border-b-2 -mb-px ${
                mode === k ? 'border-[#2E7D32] text-[#2E7D32]' : 'border-transparent text-gray-400'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {mode === 'otp' ? (
          <div className="space-y-5">
            {/* Phone */}
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5 block">Mobile Number</label>
              <div className="flex gap-2">
                <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 flex-1 focus-within:border-[#2E7D32] focus-within:ring-1 focus-within:ring-[#2E7D32] transition">
                  <Phone size={15} className="text-gray-400 shrink-0" />
                  <span className="text-gray-400 text-sm">+91</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit number"
                    maxLength={10}
                    className="flex-1 bg-transparent text-sm focus:outline-none text-gray-800"
                  />
                </div>
                <button
                  onClick={handleSendOTP}
                  disabled={loading}
                  className="px-4 bg-[#E8F5E9] text-[#2E7D32] text-xs font-bold rounded-xl hover:bg-[#C8E6C9] transition whitespace-nowrap disabled:opacity-60"
                >
                  {otpSent ? 'Resend' : 'Send OTP'}
                </button>
              </div>
            </div>

            {/* OTP digit boxes */}
            {otpSent && (
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3 block">Enter 6-digit OTP</label>
                <div className="flex gap-2 justify-between">
                  {digits.map((d, i) => (
                    <input
                      key={i}
                      ref={(el) => (digitRefs.current[i] = el)}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={d}
                      onChange={(e) => handleDigit(i, e.target.value)}
                      onKeyDown={(e) => handleDigitKey(i, e)}
                      className="w-11 h-13 text-center text-xl font-black border-2 rounded-xl focus:outline-none focus:border-[#2E7D32] focus:ring-2 focus:ring-[#C8E6C9] transition bg-gray-50 text-gray-800"
                      style={{ height: '3.25rem' }}
                    />
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={otpSent ? handleOTPLogin : handleSendOTP}
              disabled={loading}
              className="w-full bg-[#2E7D32] text-white font-extrabold py-3.5 rounded-2xl flex items-center justify-center gap-2 hover:bg-[#1B5E20] transition disabled:opacity-60 active:scale-95 text-base"
            >
              {loading
                ? <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                : <>{otpSent ? 'Verify & Login' : 'Get OTP'} <ArrowRight size={17} /></>
              }
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5 block">Phone / Email / License</label>
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 focus-within:border-[#2E7D32] focus-within:ring-1 focus-within:ring-[#2E7D32] transition">
                <Phone size={15} className="text-gray-400 shrink-0" />
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Your identifier"
                  className="flex-1 bg-transparent text-sm focus:outline-none text-gray-800"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5 block">Password</label>
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 focus-within:border-[#2E7D32] focus-within:ring-1 focus-within:ring-[#2E7D32] transition">
                <Lock size={15} className="text-gray-400 shrink-0" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="flex-1 bg-transparent text-sm focus:outline-none text-gray-800"
                />
                <button onClick={() => setShowPass(!showPass)} className="text-gray-400">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <button
              onClick={handlePasswordLogin}
              disabled={loading}
              className="w-full bg-[#2E7D32] text-white font-extrabold py-3.5 rounded-2xl flex items-center justify-center gap-2 hover:bg-[#1B5E20] transition disabled:opacity-60 active:scale-95 text-base"
            >
              {loading
                ? <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                : <>Login <ArrowRight size={17} /></>
              }
            </button>
          </div>
        )}

        <div className="mt-6 text-center text-sm text-gray-400">
          No account?{' '}
          <Link to="/register" className="text-[#2E7D32] font-bold hover:underline">
            Register here
          </Link>
        </div>
      </div>

      <p className="text-center text-gray-400 text-xs pb-6">
        🔒 Secured by Government of India
      </p>
    </div>
  );
}
