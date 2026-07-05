import React, { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { db } from '../firebase';
import { motion } from 'motion/react';
import { Activity, RefreshCw, CheckCircle, Play, Users, Calendar, ArrowLeft } from 'lucide-react';

interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  projectId: string;
  projectTitle: string;
  type: 'play' | 'complete';
  timestamp?: any;
}

export const AdminDashboard: React.FC = () => {
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchActivities = async () => {
    setLoading(true);
    setError(null);
    try {
      const q = query(
        collection(db, 'lab_user_activity'),
        orderBy('timestamp', 'desc'),
        limit(150)
      );
      const snapshot = await getDocs(q);
      const logs: ActivityLog[] = [];
      snapshot.forEach(doc => {
        const data = doc.data();
        logs.push({
          id: doc.id,
          userId: data.userId || '',
          userName: data.userName || '',
          userEmail: data.userEmail || '',
          projectId: data.projectId || '',
          projectTitle: data.projectTitle || '',
          type: data.type || 'play',
          timestamp: data.timestamp
        });
      });
      setActivities(logs);
    } catch (err: any) {
      console.error('Error fetching admin logs:', err);
      setError(err.message || 'Failed to fetch user activity logs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  const totalPlays = activities.filter(a => a.type === 'play').length;
  const totalCompletions = activities.filter(a => a.type === 'complete').length;
  const uniqueUsers = Array.from(new Set(activities.map(a => a.userEmail))).length;

  const formatDate = (ts: any) => {
    if (!ts) return 'Just now';
    const date = ts.toDate ? ts.toDate() : new Date(ts);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white text-zinc-950 font-sans min-h-screen">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 border-b border-zinc-150 pb-6">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-zinc-900 flex items-center gap-3">
            <Activity className="w-8 h-8 text-brand-blue" />
            Admin Operations Hub
          </h1>
          <p className="text-zinc-500 text-sm mt-1">
            Real-time telemetry showing user plays and completions from skill-sch.com profiles.
          </p>
        </div>
        <button
          onClick={fetchActivities}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 border border-zinc-200 hover:border-zinc-300 rounded-xl text-xs font-bold bg-white text-zinc-800 transition-all cursor-pointer shadow-sm hover:shadow active:scale-[0.98] disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'Refreshing...' : 'Refresh Activity'}
        </button>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <motion.div 
          whileHover={{ y: -2 }}
          className="bg-zinc-50 border border-zinc-200/60 rounded-2xl p-6 flex items-center justify-between shadow-sm"
        >
          <div>
            <div className="text-zinc-400 text-xs font-bold uppercase tracking-wider mb-1">Total Plays</div>
            <div className="text-3xl font-black text-zinc-900">{totalPlays}</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100/50 flex items-center justify-center text-brand-blue">
            <Play className="w-6 h-6 fill-current" />
          </div>
        </motion.div>

        <motion.div 
          whileHover={{ y: -2 }}
          className="bg-zinc-50 border border-zinc-200/60 rounded-2xl p-6 flex items-center justify-between shadow-sm"
        >
          <div>
            <div className="text-zinc-400 text-xs font-bold uppercase tracking-wider mb-1">Completions</div>
            <div className="text-3xl font-black text-zinc-900">{totalCompletions}</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100/50 flex items-center justify-center text-emerald-600">
            <CheckCircle className="w-6 h-6" />
          </div>
        </motion.div>

        <motion.div 
          whileHover={{ y: -2 }}
          className="bg-zinc-50 border border-zinc-200/60 rounded-2xl p-6 flex items-center justify-between shadow-sm"
        >
          <div>
            <div className="text-zinc-400 text-xs font-bold uppercase tracking-wider mb-1">Active Users</div>
            <div className="text-3xl font-black text-zinc-900">{uniqueUsers}</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-100/50 flex items-center justify-center text-purple-600">
            <Users className="w-6 h-6" />
          </div>
        </motion.div>
      </div>

      {/* Table section */}
      <div className="bg-white border border-zinc-200/80 rounded-2xl shadow-sm overflow-hidden">
        {loading && activities.length === 0 ? (
          <div className="p-20 text-center flex flex-col items-center justify-center">
            <RefreshCw className="w-8 h-8 text-brand-blue animate-spin mb-4" />
            <p className="text-zinc-500 text-sm">Loading activity telemetry...</p>
          </div>
        ) : error ? (
          <div className="p-20 text-center text-red-500">
            <p className="text-sm font-semibold">{error}</p>
          </div>
        ) : activities.length === 0 ? (
          <div className="p-20 text-center text-zinc-500">
            <p className="text-sm">No activity recorded yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-50 border-b border-zinc-200">
                  <th className="px-6 py-4 text-xs font-black uppercase text-zinc-400 tracking-wider">User Profile</th>
                  <th className="px-6 py-4 text-xs font-black uppercase text-zinc-400 tracking-wider">SSO ID</th>
                  <th className="px-6 py-4 text-xs font-black uppercase text-zinc-400 tracking-wider">Lab / Game</th>
                  <th className="px-6 py-4 text-xs font-black uppercase text-zinc-400 tracking-wider">Action</th>
                  <th className="px-6 py-4 text-xs font-black uppercase text-zinc-400 tracking-wider">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {activities.map((act) => (
                  <tr key={act.id} className="hover:bg-zinc-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-zinc-900 text-sm">{act.userName || 'Anonymous'}</div>
                      <div className="text-zinc-400 text-xs mt-0.5">{act.userEmail}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-mono text-[10px] bg-zinc-100 text-zinc-500 px-2.5 py-1 rounded border border-zinc-200/50">
                        {act.userId || 'Guest'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-zinc-800 text-sm">{act.projectTitle}</div>
                      <div className="text-zinc-400 text-[10px] font-mono mt-0.5">{act.projectId}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        act.type === 'complete' 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-250' 
                          : 'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${act.type === 'complete' ? 'bg-emerald-500' : 'bg-brand-blue animate-pulse'}`} />
                        {act.type === 'complete' ? 'Completed' : 'Started'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-zinc-500 flex items-center gap-1.5 mt-2.5">
                      <Calendar className="w-3.5 h-3.5 text-zinc-300" />
                      {formatDate(act.timestamp)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
