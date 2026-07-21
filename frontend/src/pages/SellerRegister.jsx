import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { registerSeller } from '../api';
import { useAuth } from '../context/AuthContext';

export default function SellerRegister() {
  const navigate = useNavigate();
  const { login } = useAuth();

  // Only keep fields that match SellerRegisterSerializer:
  // license_number, shop_name, phone, email, address, password
  const [form, setForm] = useState({
    license_number: '',
    shop_name: '',
    phone: '',
    email: '',
    address: '',
    password: '',
  });
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreed) return toast.error('Please accept terms and conditions');
    if (form.password !== confirmPassword) return toast.error('Passwords do not match');
    setLoading(true);
    try {
      // Send only the fields SellerRegisterSerializer accepts
      // confirm_password and full_name are NOT accepted by the backend
      const payload = {
        license_number: form.license_number,
        shop_name: form.shop_name,
        phone: form.phone,
        email: form.email,
        address: form.address,
        password: form.password,
      };
      // API returns { access, refresh, user: {...} }
      const { data } = await registerSeller(payload);
      login({ access: data.access, refresh: data.refresh }, data.user);
      toast.success('Seller account created!');
      navigate('/seller/dashboard');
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

  const Field = ({ label, name, type = 'text', placeholder }) => (
    <div>
      <label className="text-sm text-gray-600 font-medium block mb-1">{label}</label>
      <input
        type={type}
        value={form[name]}
        onChange={set(name)}
        placeholder={placeholder}
        className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#1B5E20] focus:ring-1 focus:ring-[#1B5E20]"
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F1F8F1]">
      <div className="bg-[#1B5E20] text-white px-4 pt-10 pb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-green-200 mb-4 hover:text-white"
        >
          <ArrowLeft size={18} /> Back
        </button>
        <h1 className="text-2xl font-bold">Register as Seller</h1>
        <p className="text-green-200 text-sm mt-1">Licensed liquor store registration</p>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-4 pb-10">
        <div className="bg-white rounded-2xl p-4 shadow-sm space-y-4">
          <h3 className="text-[#1B5E20] font-semibold text-sm uppercase tracking-wide">Shop Details</h3>
          <Field label="Shop Name" name="shop_name" placeholder="Licensed shop name" />
          <Field label="License Number" name="license_number" placeholder="Liquor license number" />
          <Field label="Shop Address" name="address" placeholder="Full address (optional)" />
          <div className="bg-[#E8F5E9] rounded-xl p-3">
            <p className="text-xs text-[#2E7D32]">
              ⚠️ Your license will be verified by the excise department before your account is activated.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm space-y-4">
          <h3 className="text-[#1B5E20] font-semibold text-sm uppercase tracking-wide">Contact Details</h3>
          <Field label="Mobile Number" name="phone" type="tel" placeholder="10-digit number (optional)" />
          <Field label="Email Address" name="email" type="email" placeholder="Business email (optional)" />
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
                className="w-full px-3 py-2.5 pr-10 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#1B5E20] focus:ring-1 focus:ring-[#1B5E20]"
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
          <div>
            <label className="text-sm text-gray-600 font-medium block mb-1">Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter password"
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#1B5E20] focus:ring-1 focus:ring-[#1B5E20]"
            />
          </div>
        </div>

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-0.5 w-4 h-4 accent-[#1B5E20]"
          />
          <span className="text-sm text-gray-600">
            I confirm that I hold a valid liquor license and agree to comply with all government
            regulations and{' '}
            <span className="text-[#1B5E20] font-medium">Terms of Service</span>.
          </span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#1B5E20] text-white font-bold py-3.5 rounded-xl hover:bg-[#2E7D32] transition disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {loading ? (
            <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
          ) : (
            'Register Shop'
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
