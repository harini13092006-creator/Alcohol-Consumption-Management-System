import { useState, useEffect } from 'react';
import { Bell, CheckCheck, ShoppingBag, AlertTriangle, Award, Heart, Megaphone, Check, TrendingDown } from 'lucide-react';
import { getNotifications, markNotificationRead } from '../../api';
import BuyerLayout from '../../components/BuyerLayout';
import toast from 'react-hot-toast';

// Notification.Type choices:
// purchase_approved, purchase_rejected, limit_warning,
// reward_earned, health_reminder, government, compliance

const TYPE_CONFIG = {
  purchase_approved: { icon: ShoppingBag, color: '#2E7D32', bg: '#E8F5E9' },
  purchase_rejected: { icon: AlertTriangle, color: '#C62828', bg: '#FFEBEE' },
  limit_warning:     { icon: AlertTriangle, color: '#F57F17', bg: '#FFF9C4' },
  reward_earned:     { icon: Award,         color: '#388E3C', bg: '#DCEDC8' },
  health_reminder:   { icon: Heart,         color: '#AD1457', bg: '#FCE4EC' },
  government:        { icon: Megaphone,     color: '#1565C0', bg: '#E3F2FD' },
  compliance:        { icon: TrendingDown,  color: '#6A1B9A', bg: '#F3E5F5' },
};

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getNotifications()
      .then(({ data }) => setNotifications(Array.isArray(data) ? data : data.results || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleRead = async (id) => {
    try {
      await markNotificationRead(id);
      setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, is_read: true } : n));
    } catch {
      toast.error('Could not mark as read');
    }
  };

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  return (
    <BuyerLayout>
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-800">Notifications</h2>
            {unreadCount > 0 && <p className="text-sm text-[#2E7D32]">{unreadCount} unread</p>}
          </div>
          <div className="w-10 h-10 bg-[#E8F5E9] rounded-xl flex items-center justify-center relative">
            <Bell size={20} className="text-[#2E7D32]" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-10">
            <div className="w-8 h-8 rounded-full border-2 border-[#2E7D32] border-t-transparent animate-spin" />
          </div>
        ) : notifications.length === 0 ? (
          <div className="text-center py-12">
            <Bell size={40} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No notifications yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((n) => {
              const cfg = TYPE_CONFIG[n.notification_type] || TYPE_CONFIG.government;
              const Icon = cfg.icon;
              const date = new Date(n.created_at).toLocaleDateString('en-IN', {
                day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
              });

              return (
                <div
                  key={n.id}
                  className={`bg-white rounded-2xl p-4 shadow-sm flex gap-3 transition ${!n.is_read ? 'border-l-4 border-[#2E7D32]' : ''}`}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: cfg.bg }}
                  >
                    <Icon size={18} style={{ color: cfg.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-gray-800">{n.title}</div>
                    <div className="text-xs text-gray-500 mt-0.5 leading-relaxed">{n.message}</div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-400">{date}</span>
                      {!n.is_read ? (
                        <button
                          onClick={() => handleRead(n.id)}
                          className="flex items-center gap-1 text-xs text-[#2E7D32] font-medium hover:underline"
                        >
                          <Check size={12} /> Mark read
                        </button>
                      ) : (
                        <CheckCheck size={14} className="text-gray-300" />
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </BuyerLayout>
  );
}
