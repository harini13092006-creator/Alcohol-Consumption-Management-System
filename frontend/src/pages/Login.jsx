import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Leaf, Phone, Lock, Eye, EyeOff, ArrowRight, KeyRound } from 'lucide-react';
import toast from 'react-hot-toast';
import { sendOTP, verifyOTP, loginPassword } from '../api';
import { useAuth } from '../context/AuthContext';

const ROLES = [
  { label: 'Buyer',      value: 'buyer' },
  { label: 'Seller',     value: 'seller' },
  { label: 'Government', value: 'government' },
];

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [mode, setMode] = useState('otp'); // 'otp' | 'password'
  const [role, setRole] = useState('buyer');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSendOTP = async () => {
    if (!phone || phone.length < 10) return toast.error('Enter a valid phone number');
    setLoading(true);
    try {
      const { data } = await sendOTP(phone);
      setOtpSent(true);
      toast.success('OTP sent successfully');
      // Backend returns otp in debug mode
      if (data.otp) toast(`Debug OTP: ${data.otp}`, { icon: '🔑', duration: 8000 });
    } catch (e) {
      toast.error(e.response?.data?.detail || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleOTPLogin = async () => {
    if (!otp) return toast.error('Enter the OTP');
    setLoading(true);
    try {
      // API returns { access, refresh, user: {...} }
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
      // API returns { access, refresh, user: {...} }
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
    <div className="min-h-screen bg-gradient-to-b from-[#1B5E20] to-[#2E7D32] flex flex-col">
      {/* Brand */}
      <div className="pt-10 pb-6 flex flex-col items-center">
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg mb-3">
          <Leaf size={32} className="text-[#2E7D32]" />
        </div>
        <h1 className="text-white text-2xl font-bold">ACMRS</h1>
        <p className="text-green-200 text-xs mt-1">Government of India</p>
      </div>

      {/* Card */}
      <div className="mx-4 bg-white rounded-2xl shadow-2xl p-6 flex-1">
        <h2 className="text-[#1B5E20] text-xl font-bold mb-1">Welcome Back</h2>
        <p className="text-gray-500 text-sm mb-5">Sign in to your account</p>

        {/* Role selector */}
        <div className="flex gap-2 mb-5 bg-[#E8F5E9] p-1 rounded-xl">
          {ROLES.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => setRole(value)}
              className={`flex-1 py-1.5 rounded-lg text-sm font-semibold transition ${
                role === value ? 'bg-[#2E7D32] text-white shadow' : 'text-[#2E7D32] hover:bg-green-100'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Mode toggle */}
        <div className="flex gap-4 mb-5">
          {['otp', 'password'].map((m) => (
            <button
              key={m}
              onClick={() => { setMode(m); setOtpSent(false); }}
              className={`text-sm font-medium pb-1 border-b-2 transition ${
                mode === m ? 'border-[#2E7D32] text-[#2E7D32]' : 'border-transparent text-gray-400'
              }`}
            >
              {m === 'otp' ? 'OTP Login' : 'Password Login'}
            </button>
          ))}
        </div>

        {mode === 'otp' ? (
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-600 font-medium block mb-1">Mobile Number</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#2E7D32] focus:ring-1 focus:ring-[#2E7D32]"
                  />
                </div>
                <button
                  onClick={handleSendOTP}
                  disabled={loading}
                  className="px-4 py-2.5 bg-[#E8F5E9] text-[#2E7D32] text-sm font-semibold rounded-xl hover:bg-[#C8E6C9] transition whitespace-nowrap"
                >
                  {otpSent ? 'Resend' : 'Send OTP'}
                </button>
              </div>
            </div>
            {otpSent && (
              <div>
                <label className="text-sm text-gray-600 font-medium block mb-1">Enter OTP</label>
                <div className="relative">
                  <KeyRound size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="6-digit OTP"
                    maxLength={6}
                    className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#2E7D32] focus:ring-1 focus:ring-[#2E7D32] tracking-widest"
                  />
                </div>
              </div>
            )}
            <button
              onClick={otpSent ? handleOTPLogin : handleSendOTP}
              disabled={loading}
              className="w-full bg-[#2E7D32] text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-[#1B5E20] transition disabled:opacity-60"
            >
              {loading ? (
                <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
              ) : (
                <>{otpSent ? 'Verify & Login' : 'Send OTP'} <ArrowRight size={16} /></>
              )}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-600 font-medium block mb-1">Phone / Email / License</label>
              <div className="relative">
                <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Enter identifier"
                  className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#2E7D32] focus:ring-1 focus:ring-[#2E7D32]"
                />
              </div>
            </div>
            <div>
              <label className="text-sm text-gray-600 font-medium block mb-1">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-9 pr-10 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#2E7D32] focus:ring-1 focus:ring-[#2E7D32]"
                />
                <button onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <button
              onClick={handlePasswordLogin}
              disabled={loading}
              className="w-full bg-[#2E7D32] text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-[#1B5E20] transition disabled:opacity-60"
            >
              {loading ? (
                <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
              ) : (
                <>Login <ArrowRight size={16} /></>
              )}
            </button>
          </div>
        )}

        <div className="mt-6 text-center text-sm text-gray-500">
          Don't have an account?{' '}
          <Link to="/register" className="text-[#2E7D32] font-semibold hover:underline">
            Register
          </Link>
        </div>
      </div>

      <p className="text-center text-green-300 text-xs py-4">
        Ministry of Health &amp; Family Welfare · Government of India
      </p>
    </div>
  );
}
