import { useEffect, useState } from 'react';
import { Bell, Sparkles, ShoppingBag, Calendar, CheckCircle2, ShieldAlert } from 'lucide-react';

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'inquiry' | 'order' | 'booking' | 'system' | 'security';
  timestamp: string;
}

interface NotificationManagerProps {
  notifications: AppNotification[];
  onClear: () => void;
}

export default function NotificationManager({ notifications, onClear }: NotificationManagerProps) {
  const [activeToast, setActiveToast] = useState<AppNotification | null>(null);

  useEffect(() => {
    if (notifications.length > 0) {
      const top = notifications[0];
      setActiveToast(top);
      const timer = setTimeout(() => {
        setActiveToast(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [notifications]);

  if (!activeToast) return null;

  const icons = {
    inquiry: <Sparkles className="w-5 h-5 text-purple-500 animate-pulse" />,
    order: <ShoppingBag className="w-5 h-5 text-emerald-500" />,
    booking: <Calendar className="w-5 h-5 text-cyan-500" />,
    system: <Bell className="w-5 h-5 text-blue-500" />,
    security: <ShieldAlert className="w-5 h-5 text-red-500" />
  };

  return (
    <div className="fixed top-24 right-5 z-50 pointer-events-none max-w-sm w-full font-sans animate-bounce-short">
      <div className="bg-slate-900 border border-slate-800 text-slate-100 p-4 rounded-xl shadow-2xl flex items-start gap-3.5 backdrop-blur-md opacity-95">
        <div className="p-2 rounded-lg bg-slate-950">
          {icons[activeToast.type] || <CheckCircle2 className="w-5 h-5 text-teal-500" />}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-400">
              {activeToast.title}
            </h4>
            <span className="text-[10px] font-mono text-slate-500">
              Just structures
            </span>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            {activeToast.message}
          </p>
        </div>
      </div>
    </div>
  );
}
