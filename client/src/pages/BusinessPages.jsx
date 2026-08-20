import React from 'react';
import { ShoppingBag, Receipt, LifeBuoy, FileText, CheckCircle } from 'lucide-react';

export const Products = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Product & Inventory Catalog</h1>
        <p className="text-sm text-slate-400">Manage products, standard pricing tiers, and warehouse stock levels.</p>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
        { name: 'Enterprise CRM Suite (Annual)', price: '$12,000 / yr', stock: 'Unlimited', cat: 'Software' },
        { name: 'Custom ERP Connector Module', price: '$4,500', stock: 'Digital', cat: 'Add-on' },
        { name: 'Dedicated Support Package (24/7)', price: '$2,500 / mo', stock: 'Available', cat: 'Services' },
      ].map((p, idx) => (
        <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3">
          <div className="p-3 bg-crm-500/10 text-crm-400 rounded-lg w-fit">
            <ShoppingBag size={22} />
          </div>
          <h3 className="font-bold text-slate-100 text-base">{p.name}</h3>
          <p className="text-xs text-slate-400">Category: {p.cat}</p>
          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            <span className="text-lg font-extrabold text-emerald-400">{p.price}</span>
            <span className="text-xs text-slate-400 bg-slate-900 px-2.5 py-1 rounded-full border border-slate-800">{p.stock}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const Invoices = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Billing & Invoices</h1>
        <p className="text-sm text-slate-400">Generate tax invoices, manage payments, and export PDF records.</p>
      </div>
    </div>
    <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
      <table className="w-full text-left text-sm text-slate-300">
        <thead className="bg-slate-900/60 text-slate-400 uppercase text-xs border-b border-slate-800">
          <tr>
            <th className="px-6 py-4">Invoice #</th>
            <th className="px-6 py-4">Customer</th>
            <th className="px-6 py-4">Total Amount</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Due Date</th>
            <th className="px-6 py-4">Export</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {[
            { num: 'INV-2026-001', cust: 'Acme Enterprise', amt: '$120,000', status: 'PAID', due: '2026-08-10' },
            { num: 'INV-2026-002', cust: 'Apex Inc', amt: '$45,000', status: 'SENT', due: '2026-08-25' },
          ].map((inv, i) => (
            <tr key={i} className="hover:bg-slate-900/40">
              <td className="px-6 py-4 font-bold text-slate-100">{inv.num}</td>
              <td className="px-6 py-4">{inv.cust}</td>
              <td className="px-6 py-4 font-bold text-emerald-400">{inv.amt}</td>
              <td className="px-6 py-4">
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                  inv.status === 'PAID' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                }`}>
                  {inv.status}
                </span>
              </td>
              <td className="px-6 py-4 text-slate-400">{inv.due}</td>
              <td className="px-6 py-4">
                <button className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded flex items-center space-x-1">
                  <FileText size={14} />
                  <span>Download PDF</span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export const Tickets = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Customer Support Desk</h1>
        <p className="text-sm text-slate-400">Manage incoming service tickets, SLA resolutions, and agent assignments.</p>
      </div>
    </div>
    <div className="space-y-4">
      {[
        { id: 'TICK-901', title: 'API Integration Timeout on Webhook', client: 'Acme Enterprise', priority: 'HIGH', status: 'IN_PROGRESS' },
        { id: 'TICK-902', title: 'SSO Authentication Configuration Assistance', client: 'GlobalCare', priority: 'MEDIUM', status: 'OPEN' }
      ].map((t, i) => (
        <div key={i} className="bg-slate-950 border border-slate-800 rounded-xl p-5 flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center space-x-3">
              <span className="text-xs font-bold text-crm-400">{t.id}</span>
              <h3 className="font-bold text-slate-100 text-sm">{t.title}</h3>
            </div>
            <p className="text-xs text-slate-400">Client: {t.client}</p>
          </div>
          <div className="flex items-center space-x-4">
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
              {t.priority}
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300">
              {t.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  </div>
);
