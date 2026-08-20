import React from 'react';
import { useSelector } from 'react-redux';
import { Users, UserCheck, DollarSign, LifeBuoy, ArrowUpRight, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const revenueData = [
  { month: 'Jan', revenue: 45000 },
  { month: 'Feb', revenue: 52000 },
  { month: 'Mar', revenue: 61000 },
  { month: 'Apr', revenue: 58000 },
  { month: 'May', revenue: 73000 },
  { month: 'Jun', revenue: 89000 },
  { month: 'Jul', revenue: 95000 },
];

const leadConversionData = [
  { stage: 'Prospect', count: 120 },
  { stage: 'Qualified', count: 85 },
  { stage: 'Proposal', count: 42 },
  { stage: 'Closed Won', count: 28 },
];

export const Dashboard = () => {
  const { customers, leads, deals } = useSelector((state) => state.crm);

  const totalRevenue = deals
    .filter(d => d.stage === 'CLOSED_WON' || d.stage === 'NEGOTIATION' || d.stage === 'PROPOSAL')
    .reduce((acc, d) => acc + d.amount, 0);

  const stats = [
    { label: 'Total Customers', value: customers.length, change: '+12.5%', icon: Users, color: 'from-blue-500 to-indigo-600' },
    { label: 'Active Leads', value: leads.length, change: '+8.2%', icon: UserCheck, color: 'from-emerald-500 to-teal-600' },
    { label: 'Pipeline Forecast', value: `$${totalRevenue.toLocaleString()}`, change: '+24.1%', icon: DollarSign, color: 'from-amber-500 to-orange-600' },
    { label: 'Open Tickets', value: '4', change: '-5.0%', icon: LifeBuoy, color: 'from-purple-500 to-pink-600' },
  ];

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Executive Performance Dashboard</h1>
          <p className="text-sm text-slate-400">Real-time business telemetry and revenue forecasts.</p>
        </div>
        <button className="bg-crm-600 hover:bg-crm-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition shadow-lg shadow-crm-600/30">
          Generate Monthly Report
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-slate-950 border border-slate-800 rounded-xl p-5 relative overflow-hidden shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">{stat.label}</span>
                <div className={`p-2.5 rounded-lg bg-gradient-to-br ${stat.color} text-white shadow-md`}>
                  <Icon size={20} />
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-extrabold text-slate-100">{stat.value}</h3>
                <div className="flex items-center space-x-1 mt-1 text-xs text-emerald-400 font-medium">
                  <TrendingUp size={14} />
                  <span>{stat.change} vs last month</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Trend Area Chart */}
        <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-bold text-slate-100">Revenue Trajectory</h2>
              <p className="text-xs text-slate-400">Monthly gross sales analytics (2026)</p>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0284c7" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#0284c7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} tickFormatter={(v) => `$${v/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc' }}
                  formatter={(val) => [`$${val.toLocaleString()}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#0284c7" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Lead Conversion Funnel */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
          <h2 className="text-base font-bold text-slate-100 mb-1">Sales Funnel</h2>
          <p className="text-xs text-slate-400 mb-6">Lead conversion progression</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={leadConversionData} layout="vertical">
                <XAxis type="number" stroke="#64748b" fontSize={12} />
                <YAxis dataKey="stage" type="category" stroke="#64748b" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc' }} />
                <Bar dataKey="count" fill="#3b82f6" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
