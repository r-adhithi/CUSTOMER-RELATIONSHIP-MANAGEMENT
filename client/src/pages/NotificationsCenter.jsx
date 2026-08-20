import React, { useState, useEffect } from 'react';
import { Bell, Check, Trash2, Wifi, ShieldAlert } from 'lucide-react';

export const NotificationsCenter = () => {
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New Lead Assigned', message: 'Lead "Cloud Migration Deal" assigned to you.', type: 'INFO', time: '10 mins ago', isRead: false },
    { id: 2, title: 'Invoice Generated', message: 'Invoice #INV-2026-001 ($120,000) was marked as PAID.', type: 'SUCCESS', time: '1 hour ago', isRead: false },
    { id: 3, title: 'High Priority Ticket', message: 'Support Ticket #TICK-901 escalated.', type: 'WARNING', time: '2 hours ago', isRead: true },
  ]);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Connect to FastAPI WebSocket Gateway
    const ws = new WebSocket('ws://localhost:8000/ws/1');
    
    ws.onopen = () => {
      setIsConnected(true);
    };

    ws.onmessage = (event) => {
      try {
        const newNotif = JSON.parse(event.data);
        setNotifications(prev => [newNotif, ...prev]);
      } catch (err) {
        console.log('WS text message:', event.data);
      }
    };

    ws.onclose = () => {
      setIsConnected(false);
    };

    return () => ws.close();
  }, []);

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center space-x-3">
            <span>Notifications Gateway</span>
            <span className={`flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
              isConnected ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-800 text-slate-400'
            }`}>
              <Wifi size={12} className={isConnected ? 'animate-pulse' : ''} />
              <span>{isConnected ? 'WebSocket Live' : 'Offline Mode'}</span>
            </span>
          </h1>
          <p className="text-sm text-slate-400">Real-time alerts streamed directly from the MongoDB notification engine.</p>
        </div>
        <button 
          onClick={markAllAsRead}
          className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-3 py-2 rounded-lg transition flex items-center space-x-2"
        >
          <Check size={14} />
          <span>Mark All as Read</span>
        </button>
      </div>

      <div className="space-y-3">
        {notifications.map((n) => (
          <div 
            key={n.id} 
            className={`p-4 rounded-xl border transition flex items-center justify-between ${
              n.isRead ? 'bg-slate-950 border-slate-800/80 opacity-75' : 'bg-slate-900 border-slate-700 shadow-md'
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400 mt-0.5">
                <Bell size={18} />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h4 className="font-bold text-slate-100 text-sm">{n.title}</h4>
                  {!n.isRead && <span className="w-2 h-2 rounded-full bg-sky-500"></span>}
                </div>
                <p className="text-xs text-slate-300 mt-0.5">{n.message}</p>
                <span className="text-[10px] text-slate-500 mt-1 block">{n.time}</span>
              </div>
            </div>
            <button 
              onClick={() => deleteNotification(n.id)}
              className="text-slate-500 hover:text-rose-400 p-1.5 transition"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
