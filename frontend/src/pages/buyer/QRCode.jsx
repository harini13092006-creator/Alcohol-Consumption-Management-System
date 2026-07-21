import { useState, useEffect } from 'react';
import { ArrowLeft, RefreshCw, Download, ShieldCheck, ShieldX, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import toast from 'react-hot-toast';
import { getBuyerProfile, refreshQR } from '../../api';
import BuyerLayout from '../../components/BuyerLayout';

// BuyerProfileSerializer fields:
// id, full_name, phone, email, aadhaar_masked, verification_status,
// qr_token, reward_points, health_score, risk_level,
// daily_units_consumed, weekly_units_consumed, monthly_units_consumed

const VERIFICATION_CONFIG = {
  verified: { icon: ShieldCheck, color: '#2E7D32', label: 'Aadhaar Verified', textClass: 'text-green-200' },
  pending:  { icon: Clock,       color: '#F9A825', label: 'Verification Pending', textClass: 'text-yellow-200' },
  rejected: { icon: ShieldX,     color: '#C62828', label: 'Verification Rejected', textClass: 'text-red-200' },
};

export default function BuyerQRCode() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = () => {
    setLoading(true);
    getBuyerProfile()
      .then(({ data }) => setProfile(data))
      .catch(() => toast.error('Failed to load profile'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await refreshQR();
      await load();
      toast.success('QR Code refreshed');
    } catch {
      toast.error('Failed to refresh QR');
    } finally {
      setRefreshing(false);
    }
  };

  const verStatus = (profile?.verification_status || 'pending').toLowerCase();
  const vc = VERIFICATION_CONFIG[verStatus] || VERIFICATION_CONFIG.pending;
  const VIcon = vc.icon;

  return (
    <BuyerLayout>
      <div className="p-4">
        <button onClick={() => navigate('/buyer/dashboard')} className="flex items-center gap-2 text-[#2E7D32] mb-4 font-medium">
          <ArrowLeft size={18} /> Back
        </button>

        <div className="bg-gradient-to-b from-[#2E7D32] to-[#388E3C] rounded-3xl p-6 text-white text-center shadow-xl">
          <div className="text-sm text-green-200 mb-1">Government of India · ACMRS</div>
          <h2 className="text-xl font-bold mb-4">My Purchase QR Code</h2>

          {loading ? (
            <div className="w-48 h-48 mx-auto bg-white/10 rounded-2xl flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border-2 border-white border-t-transparent animate-spin" />
            </div>
          ) : profile?.qr_token ? (
            <div className="bg-white p-4 rounded-2xl inline-block shadow-lg mx-auto">
              <QRCodeSVG
                value={profile.qr_token}
                size={180}
                fgColor="#1B5E20"
                level="H"
                includeMargin={false}
              />
            </div>
          ) : (
            <div className="w-48 h-48 mx-auto bg-white/10 rounded-2xl flex items-center justify-center">
              <span className="text-green-200 text-sm">No QR available</span>
            </div>
          )}

          <div className="mt-4 flex items-center justify-center gap-2">
            <VIcon size={16} style={{ color: vc.color === '#2E7D32' ? '#86efac' : '#fde68a' }} />
            <span className={`text-sm ${vc.textClass}`}>{vc.label}</span>
          </div>
        </div>

        {/* Stats from profile — fields that exist in BuyerProfileSerializer */}
        {profile && (
          <div className="mt-4 bg-white rounded-2xl p-4 shadow-sm space-y-3">
            <div className="text-sm font-semibold text-gray-700">Profile Summary</div>
            {[
              { label: 'Today Used',    value: `${Number(profile.daily_units_consumed || 0).toFixed(2)} units` },
              { label: 'Monthly Used',  value: `${Number(profile.monthly_units_consumed || 0).toFixed(2)} units` },
              { label: 'Risk Level',    value: profile.risk_level || '—' },
              { label: 'Reward Points', value: `${profile.reward_points ?? 0} pts` },
              { label: 'Health Score',  value: profile.health_score ?? '—' },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                <span className="text-sm text-gray-500">{label}</span>
                <span className="text-sm font-semibold text-[#2E7D32]">{value}</span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-4 flex gap-3">
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex-1 flex items-center justify-center gap-2 bg-[#E8F5E9] text-[#2E7D32] font-semibold py-3 rounded-xl hover:bg-[#C8E6C9] transition"
          >
            <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
            Refresh QR
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 bg-[#2E7D32] text-white font-semibold py-3 rounded-xl hover:bg-[#1B5E20] transition">
            <Download size={16} />
            Download
          </button>
        </div>
      </div>
    </BuyerLayout>
  );
}
