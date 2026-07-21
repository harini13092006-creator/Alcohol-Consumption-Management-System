import { useNavigate } from 'react-router-dom';
import { Leaf, ShieldCheck, Award, ChartBar } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: 'Verified Purchases',
    desc: 'Every alcohol purchase is government-verified and linked to your Aadhaar identity.',
  },
  {
    icon: ChartBar,
    title: 'Track Consumption',
    desc: 'Monitor your daily, weekly and monthly alcohol units against government health limits.',
  },
  {
    icon: Award,
    title: 'Earn Rewards',
    desc: 'Responsible drinking earns you reward points redeemable for health and lifestyle benefits.',
  },
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1B5E20] to-[#2E7D32] flex flex-col">
      {/* Header */}
      <header className="px-6 pt-10 pb-6 flex flex-col items-center text-center">
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl mb-4">
          <Leaf size={40} className="text-[#2E7D32]" />
        </div>
        <div className="text-green-200 text-sm tracking-widest uppercase mb-1">Government of India</div>
        <h1 className="text-white text-3xl font-bold leading-tight">ACMRS</h1>
        <p className="text-green-200 text-sm mt-1">Alcohol Consumption Management &amp; Reward System</p>
      </header>

      {/* Hero card */}
      <div className="mx-4 bg-white/10 backdrop-blur rounded-2xl p-6 mb-6 text-center border border-white/20">
        <h2 className="text-white text-xl font-semibold mb-2">Responsible Drinking, Rewarded</h2>
        <p className="text-green-100 text-sm leading-relaxed">
          A secure government platform that encourages responsible alcohol consumption, tracks purchases, 
          and rewards citizens who stay within healthy limits.
        </p>
      </div>

      {/* Features */}
      <div className="px-4 space-y-3 mb-8">
        {features.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="bg-white/10 backdrop-blur rounded-xl p-4 flex gap-4 items-start border border-white/10">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center shrink-0">
              <Icon size={20} className="text-white" />
            </div>
            <div>
              <div className="text-white font-semibold text-sm">{title}</div>
              <div className="text-green-200 text-xs mt-0.5 leading-relaxed">{desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-auto px-6 pb-10 space-y-3">
        <button
          onClick={() => navigate('/login')}
          className="w-full bg-white text-[#2E7D32] font-bold py-3.5 rounded-xl shadow-lg hover:bg-green-50 transition text-base"
        >
          Login to Your Account
        </button>
        <button
          onClick={() => navigate('/register')}
          className="w-full bg-transparent border-2 border-white text-white font-semibold py-3.5 rounded-xl hover:bg-white/10 transition text-base"
        >
          Create New Account
        </button>
        <p className="text-center text-green-300 text-xs mt-2">
          Ministry of Health &amp; Family Welfare · Government of India
        </p>
      </div>
    </div>
  );
}
