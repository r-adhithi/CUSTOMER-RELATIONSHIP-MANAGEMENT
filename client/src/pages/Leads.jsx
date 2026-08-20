import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Plus, UserCheck, ArrowRight, Award } from 'lucide-react';
import { convertLeadToCustomer, addLead } from '../redux/slices/crmSlice';

export const Leads = () => {
  const { leads } = useSelector((state) => state.crm);
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '', contact_name: '', company_name: '', email: '', phone: '', lead_source: 'WEBSITE', lead_score: 50, notes: ''
  });

  const handleConvert = (leadId) => {
    dispatch(convertLeadToCustomer(leadId));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addLead({ ...formData, status: 'NEW' }));
    setIsModalOpen(false);
    setFormData({ title: '', contact_name: '', company_name: '', email: '', phone: '', lead_source: 'WEBSITE', lead_score: 50, notes: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Lead Pipeline & Scoring</h1>
          <p className="text-sm text-slate-400">Track prospective leads, analyze lead scores, and convert won leads into customer accounts.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-crm-600 hover:bg-crm-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition flex items-center space-x-2 shadow-lg shadow-crm-600/30"
        >
          <Plus size={18} />
          <span>Create Lead</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {leads.map((lead) => (
          <div key={lead.id} className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-crm-500/10 text-crm-400 border border-crm-500/20">
                  {lead.status}
                </span>
                <div className="flex items-center space-x-1 text-xs font-bold text-amber-400 bg-amber-400/10 px-2 py-1 rounded-md">
                  <Award size={14} />
                  <span>Score: {lead.lead_score}</span>
                </div>
              </div>

              <div className="mt-3">
                <h3 className="text-base font-bold text-slate-100">{lead.title}</h3>
                <p className="text-xs text-slate-400">{lead.contact_name} • {lead.company_name}</p>
              </div>

              <div className="mt-3 text-xs text-slate-400 space-y-1">
                <p><span className="text-slate-500">Email:</span> {lead.email}</p>
                <p><span className="text-slate-500">Source:</span> {lead.lead_source}</p>
                {lead.notes && <p className="italic text-slate-400 mt-2 bg-slate-900 p-2 rounded">{lead.notes}</p>}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              {lead.status === 'WON' ? (
                <span className="text-xs font-bold text-emerald-400 flex items-center space-x-1">
                  <UserCheck size={16} />
                  <span>Converted to Customer</span>
                </span>
              ) : (
                <button 
                  onClick={() => handleConvert(lead.id)}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold py-2 rounded-lg transition flex items-center justify-center space-x-2 border border-slate-700"
                >
                  <span>Convert to Customer</span>
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h2 className="text-xl font-bold text-slate-100">Create New Lead</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-400">Lead Title</label>
                <input 
                  type="text" required 
                  value={formData.title} 
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm text-slate-200 focus:outline-none focus:border-crm-500 mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-400">Contact Person</label>
                <input 
                  type="text" required 
                  value={formData.contact_name} 
                  onChange={e => setFormData({...formData, contact_name: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm text-slate-200 focus:outline-none focus:border-crm-500 mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-400">Company Name</label>
                <input 
                  type="text" required 
                  value={formData.company_name} 
                  onChange={e => setFormData({...formData, company_name: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm text-slate-200 focus:outline-none focus:border-crm-500 mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-400">Email Address</label>
                <input 
                  type="email" required 
                  value={formData.email} 
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm text-slate-200 focus:outline-none focus:border-crm-500 mt-1"
                />
              </div>
              <div className="flex justify-end space-x-3 pt-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm text-slate-400 hover:text-slate-200">Cancel</button>
                <button type="submit" className="bg-crm-600 hover:bg-crm-700 text-white text-sm font-semibold px-4 py-2 rounded-lg">Save Lead</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
