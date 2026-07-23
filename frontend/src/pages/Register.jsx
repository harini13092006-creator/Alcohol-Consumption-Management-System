import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Register() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F5FAF5] flex flex-col">

      {/* Header */}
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
        <h1 className="text-white text-2xl font-black">Join ACMRS</h1>
        <p className="text-green-200 text-xs mt-1">Choose your account type to get started</p>
      </div>

      {/* Card */}
      <div className="mx-4 -mt-10 bg-white rounded-3xl shadow-xl p-6 relative z-10 mb-6">
        <h2 className="text-gray-800 text-xl font-extrabold mb-1">Create Account</h2>
        <p className="text-gray-400 text-sm mb-6">Select the type that applies to you</p>

        <div className="space-y-3">
          {/* Buyer */}
          <button
            onClick={() => navigate('/register/buyer')}
            className="w-full text-left group"
          >
            <div className="flex items-center gap-4 p-4 rounded-2xl border-2 border-gray-100 hover:border-[#2E7D32] hover:bg-[#F1FBF1] transition">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#43A047] to-[#2E7D32] flex items-center justify-center text-2xl shadow-md shrink-0">
                🧍
              </div>
              <div className="flex-1">
                <div className="font-extrabold text-gray-800 text-base">I am a Buyer</div>
                <div className="text-gray-500 text-xs mt-0.5">Track consumption, earn rewards, stay within limits</div>
                <div className="flex gap-2 mt-2">
                  {['Free', 'Aadhaar KYC', 'Rewards'].map((t) => (
                    <span key={t} className="text-[10px] bg-[#E8F5E9] text-[#2E7D32] font-semibold px-2 py-0.5 rounded-full">{t}</span>
                  ))}
                </div>
              </div>
              <ArrowRight size={18} className="text-gray-300 group-hover:text-[#2E7D32] transition" />
            </div>
          </button>

          {/* Seller */}
          <button
            onClick={() => navigate('/register/seller')}
            className="w-full text-left group"
          >
            <div className="flex items-center gap-4 p-4 rounded-2xl border-2 border-gray-100 hover:border-[#1B5E20] hover:bg-[#F1FBF1] transition">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] flex items-center justify-center text-2xl shadow-md shrink-0">
                🏪
              </div>
              <div className="flex-1">
                <div className="font-extrabold text-gray-800 text-base">I am a Seller</div>
                <div className="text-gray-500 text-xs mt-0.5">Licensed liquor store — verify buyers, sell responsibly</div>
                <div className="flex gap-2 mt-2">
                  {['License Required', 'Compliance Score', 'Ratings'].map((t) => (
                    <span key={t} className="text-[10px] bg-[#E8F5E9] text-[#1B5E20] font-semibold px-2 py-0.5 rounded-full">{t}</span>
                  ))}
                </div>
              </div>
              <ArrowRight size={18} className="text-gray-300 group-hover:text-[#1B5E20] transition" />
            </div>
          </button>
        </div>

        <div className="mt-6 text-center text-sm text-gray-400">
          Already registered?{' '}
          <Link to="/login" className="text-[#2E7D32] font-bold hover:underline">
            Login
          </Link>
        </div>
      </div>

      <p className="text-center text-gray-400 text-xs pb-6">🔒 Ministry of Health · Government of India</p>
    </div>
  );
}
