import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { registerBuyer } from '../api';
import { useAuth } from '../context/AuthContext';

export default function BuyerRegister() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({
    full_name: '',
    date_of_birth: '',
    gender: '',
    phone: '',
    email: '',
    aadhaar_number: '',
    password: '',
    confirm_password: '',
  });
  const [showPass, setShowPass] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!acceptTerms) return toast.error('Please accept terms and conditions');
    if (form.password !== form.confirm_password) return toast.error('Passwords do not match');
    setLoading(true);
    try {
      // Build payload matching backend BuyerRegisterSerializer exactly
      const payload = {
        full_name: form.full_name,
        date_of_birth: form.date_of_birth,
        gender: form.gender,         // 'male' | 'female' | 'other'
        phone: form.phone,
        email: form.email,
        aadhaar_number: form.aadhaar_number,
        password: form.password,
        confirm_password: form.confirm_password,
        accept_terms: true,          // required boolean
      };
      // API returns { access, refresh, user: {...} }
      const { data } = await registerBuyer(payload);
      login({ access: data.access, refresh: data.refresh }, data.user);
      toast.success('Account created successfully!');
      navigate('/buyer/dashboard');
    } catch (err) {
      const errs = err.response?.data;
      const msg = errs
        ? Object.entries(errs)
            .map(([k, v]) => `${k}: ${Array.isArray(v) ? v[0] : v}`)
            .join(', ')
        : 'Registration failed';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const Field = ({ label, name, type = 'text', placeholder, children }) => (
    <div>
      <label className="text-sm text-gray-600 font-medium block mb-1">{label}</label>
      {children || (
        <input
          type={type}
          value={form[name]}
          onChange={set(name)}
          placeholder={placeholder}
          className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#2E7D32] focus:ring-1 focus:ring-[#2E7D32]"
        />
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F1F8F1]">
      {/* Header */}
      <div className="bg-[#2E7D32] text-white px-4 pt-10 pb-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-green-200 mb-4 hover:text-white">
          <ArrowLeft size={18} /> Back
        </button>
        <h1 className="text-2xl font-bold">Create Buyer Account</h1>
        <p className="text-green-200 text-sm mt-1">Register to track your consumption and earn rewards</p>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-4 pb-10">
        <div className="bg-white rounded-2xl p-4 shadow-sm space-y-4">
          <h3 className="text-[#1B5E20] font-semibold text-sm uppercase tracking-wide">Personal Information</h3>
          <Field label="Full Name" name="full_name" placeholder="As per Aadhaar" />
          <div className="grid grid-cols-2 gap-3">
            <Field label="Date of Birth" name="date_of_birth" type="date" />
            <Field label="Gender">
              {/* Values must match backend Gender choices: 'male', 'female', 'other' */}
              <select
                value={form.gender}
                onChange={set('gender')}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#2E7D32] focus:ring-1 focus:ring-[#2E7D32] bg-white"
              >
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </Field>
          </div>
          <Field label="Mobile Number" name="phone" type="tel" placeholder="10-digit number" />
          <Field label="Email Address" name="email" type="email" placeholder="Optional" />
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm space-y-4">
          <h3 className="text-[#1B5E20] font-semibold text-sm uppercase tracking-wide">Identity Verification</h3>
          <Field label="Aadhaar Number" name="aadhaar_number" placeholder="12-digit Aadhaar number" />
          <p className="text-xs text-gray-400">Your Aadhaar is encrypted and stored securely per government guidelines.</p>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm space-y-4">
          <h3 className="text-[#1B5E20] font-semibold text-sm uppercase tracking-wide">Set Password</h3>
          <div>
            <label className="text-sm text-gray-600 font-medium block mb-1">Password</label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                value={form.password}
                onChange={set('password')}
                placeholder="Minimum 8 characters"
                className="w-full px-3 py-2.5 pr-10 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#2E7D32] focus:ring-1 focus:ring-[#2E7D32]"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <Field label="Confirm Password" name="confirm_password" type="password" placeholder="Re-enter password" />
        </div>

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={acceptTerms}
            onChange={(e) => setAcceptTerms(e.target.checked)}
            className="mt-0.5 w-4 h-4 accent-[#2E7D32]"
          />
          <span className="text-sm text-gray-600">
            I agree to the{' '}
            <span className="text-[#2E7D32] font-medium">Terms of Service</span> and{' '}
            <span className="text-[#2E7D32] font-medium">Privacy Policy</span>. I consent to my
            information being used for government health monitoring.
          </span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#2E7D32] text-white font-bold py-3.5 rounded-xl hover:bg-[#1B5E20] transition disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {loading ? (
            <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
          ) : (
            'Create Account'
          )}
        </button>

        <p className="text-center text-sm text-gray-500">
          Already have an account?{' '}
          <Link to="/login" className="text-[#2E7D32] font-semibold">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
