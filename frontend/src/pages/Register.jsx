import { useNavigate, Link } from 'react-router-dom';
import { Leaf, Users, Store } from 'lucide-react';

export default function Register() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1B5E20] to-[#2E7D32] flex flex-col">
      <div className="pt-10 pb-6 flex flex-col items-center">
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg mb-3">
          <Leaf size={32} className="text-[#2E7D32]" />
        </div>
        <h1 className="text-white text-2xl font-bold">ACMRS</h1>
        <p className="text-green-200 text-xs mt-1">Government of India</p>
      </div>

      <div className="mx-4 bg-white rounded-2xl shadow-2xl p-6">
        <h2 className="text-[#1B5E20] text-xl font-bold mb-1">Create Account</h2>
        <p className="text-gray-500 text-sm mb-6">Choose your account type to get started</p>

        <div className="space-y-4">
          <button
            onClick={() => navigate('/register/buyer')}
            className="w-full border-2 border-[#E8F5E9] hover:border-[#2E7D32] rounded-2xl p-5 text-left transition group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#E8F5E9] group-hover:bg-[#2E7D32] rounded-xl flex items-center justify-center transition">
                <Users size={24} className="text-[#2E7D32] group-hover:text-white transition" />
              </div>
              <div>
                <div className="text-[#1B5E20] font-bold text-base">Register as Buyer</div>
                <div className="text-gray-500 text-sm mt-0.5">Track consumption, earn rewards, stay healthy</div>
              </div>
            </div>
          </button>

          <button
            onClick={() => navigate('/register/seller')}
            className="w-full border-2 border-[#E8F5E9] hover:border-[#1B5E20] rounded-2xl p-5 text-left transition group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#E8F5E9] group-hover:bg-[#1B5E20] rounded-xl flex items-center justify-center transition">
                <Store size={24} className="text-[#1B5E20] group-hover:text-white transition" />
              </div>
              <div>
                <div className="text-[#1B5E20] font-bold text-base">Register as Seller</div>
                <div className="text-gray-500 text-sm mt-0.5">Licensed liquor store — sell responsibly</div>
              </div>
            </div>
          </button>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">
          Already have an account?{' '}
          <Link to="/login" className="text-[#2E7D32] font-semibold hover:underline">
            Login
          </Link>
        </div>
      </div>

      <p className="text-center text-green-300 text-xs py-4">
        Ministry of Health &amp; Family Welfare · Government of India
      </p>
    </div>
  );
}
