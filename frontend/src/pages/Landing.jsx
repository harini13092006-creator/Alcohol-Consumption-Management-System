import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-hidden">

      {/* ── Hero ── */}
      <div className="relative bg-gradient-to-br from-[#1B5E20] via-[#2E7D32] to-[#388E3C] px-6 pt-14 pb-32 text-center overflow-hidden">
        {/* decorative blobs */}
        <div className="absolute -top-10 -right-10 w-52 h-52 rounded-full bg-white/5" />
        <div className="absolute top-20 -left-16 w-40 h-40 rounded-full bg-white/5" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120%] h-24 bg-white rounded-t-[60%]" />

        {/* Logo */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white shadow-xl mb-5">
          <svg viewBox="0 0 64 64" className="w-11 h-11">
            <circle cx="32" cy="32" r="30" fill="#E8F5E9"/>
            <path d="M32 10 C32 10 14 22 14 36 C14 47 22 54 32 54 C42 54 50 47 50 36 C50 22 32 10 32 10Z" fill="#2E7D32"/>
            <path d="M32 20 C32 20 40 30 40 38 C40 43 36.4 47 32 47 C27.6 47 24 43 24 38 C24 30 32 20 32 20Z" fill="#66BB6A"/>
            <path d="M32 30 L32 52" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>

        <div className="text-green-300 text-xs tracking-[0.2em] uppercase mb-1 font-semibold">Government of India</div>
        <h1 className="text-white text-4xl font-black mb-2 tracking-tight">ACMRS</h1>
        <p className="text-green-200 text-sm leading-relaxed max-w-xs mx-auto">
          Alcohol Consumption Management &amp; Reward System
        </p>
      </div>

      {/* ── Stats strip ── */}
      <div className="mx-4 -mt-10 relative z-10 bg-white rounded-2xl shadow-lg p-4 grid grid-cols-3 divide-x divide-gray-100">
        {[
          { n: '10L+', label: 'Citizens' },
          { n: '45K+', label: 'Sellers' },
          { n: '2.4Cr', label: 'Purchases' },
        ].map(({ n, label }) => (
          <div key={label} className="flex flex-col items-center py-1">
            <span className="text-xl font-black text-[#2E7D32]">{n}</span>
            <span className="text-xs text-gray-500 mt-0.5">{label}</span>
          </div>
        ))}
      </div>

      {/* ── Tagline ── */}
      <div className="px-6 mt-7 text-center">
        <h2 className="text-2xl font-extrabold text-gray-800 leading-snug">
          Drink Responsibly.<br/>
          <span className="text-[#2E7D32]">Earn Rewards.</span>
        </h2>
        <p className="text-sm text-gray-500 mt-2 leading-relaxed">
          A secure government platform that tracks alcohol purchases, enforces health limits, and rewards responsible citizens.
        </p>
      </div>

      {/* ── Feature cards ── */}
      <div className="px-4 mt-6 space-y-3">
        {[
          {
            emoji: '🛡️',
            bg: '#E8F5E9',
            title: 'Aadhaar-Verified Purchases',
            desc: 'Every purchase is linked to your identity. No double-buying, no bypassing limits.',
          },
          {
            emoji: '📊',
            bg: '#E3F2FD',
            title: 'Track Your Units',
            desc: 'See daily, weekly and monthly alcohol units against government health limits — in real time.',
          },
          {
            emoji: '🏆',
            bg: '#FFF9C4',
            title: 'Earn Reward Points',
            desc: 'Stay within limits, earn points. Redeem for health and lifestyle benefits.',
          },
          {
            emoji: '🔒',
            bg: '#FCE4EC',
            title: 'Secure &amp; Private',
            desc: 'Bank-grade encryption. Your Aadhaar is stored encrypted per government data policy.',
          },
        ].map(({ emoji, bg, title, desc }) => (
          <div key={title} className="flex items-start gap-4 bg-white rounded-2xl p-4 shadow-sm border border-gray-50">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0" style={{ background: bg }}>
              {emoji}
            </div>
            <div>
              <div className="font-bold text-sm text-gray-800">{title}</div>
              <div className="text-xs text-gray-500 mt-0.5 leading-relaxed">{desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ── CTA ── */}
      <div className="mt-auto px-6 pt-8 pb-10 space-y-3">
        <button
          onClick={() => navigate('/login')}
          className="w-full bg-[#2E7D32] text-white font-extrabold py-4 rounded-2xl shadow-lg hover:bg-[#1B5E20] transition text-base active:scale-95"
        >
          Login to My Account
        </button>
        <button
          onClick={() => navigate('/register')}
          className="w-full border-2 border-[#2E7D32] text-[#2E7D32] font-bold py-3.5 rounded-2xl hover:bg-[#E8F5E9] transition text-base active:scale-95"
        >
          Create New Account
        </button>
        <p className="text-center text-gray-400 text-xs pt-1">
          Ministry of Health &amp; Family Welfare · Govt. of India
        </p>
      </div>
    </div>
  );
}
