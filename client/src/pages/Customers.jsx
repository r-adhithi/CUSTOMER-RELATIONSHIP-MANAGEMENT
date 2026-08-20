import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Plus, Search, Filter, Mail, Phone, Building2 } from 'lucide-react';
import { addCustomer } from '../redux/slices/crmSlice';

export const Customers = () => {
  const { customers } = useSelector((state) => state.crm);
  const dispatch = useDispatch();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    full_name: '', company_name: '', email: '', phone_number: '', industry: 'Technology', customer_type: 'ENTERPRISE'
  });

  const filteredCustomers = customers.filter(c => 
    c.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.company_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addCustomer(formData));
    setIsModalOpen(false);
    setFormData({ full_name: '', company_name: '', email: '', phone_number: '', industry: 'Technology', customer_type: 'ENTERPRISE' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Customer Directory</h1>
          <p className="text-sm text-slate-400">Manage client accounts, contact profiles, and communication history.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-crm-600 hover:bg-crm-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition flex items-center space-x-2 shadow-lg shadow-crm-600/30"
        >
          <Plus size={18} />
          <span>Add Customer</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
        <div className="relative w-80">
          <Search className="absolute left-3 top-2.5 text-slate-500" size={18} />
          <input 
            type="text"
            placeholder="Search customers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-crm-500"
          />
        </div>
      </div>

      {/* Customer Data Table */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-900/60 text-slate-400 uppercase text-xs border-b border-slate-800">
            <tr>
              <th className="px-6 py-4 font-semibold">Customer Name</th>
              <th className="px-6 py-4 font-semibold">Company</th>
              <th className="px-6 py-4 font-semibold">Contact Info</th>
              <th className="px-6 py-4 font-semibold">Industry</th>
              <th className="px-6 py-4 font-semibold">Type</th>
              <th className="px-6 py-4 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredCustomers.map((customer) => (
              <tr key={customer.id} className="hover:bg-slate-900/40 transition">
                <td className="px-6 py-4 font-semibold text-slate-100">{customer.full_name}</td>
                <td className="px-6 py-4 text-slate-300 flex items-center space-x-2">
                  <Building2 size={16} className="text-slate-500" />
                  <span>{customer.company_name}</span>
                </td>
                <td className="px-6 py-4 space-y-1">
                  <div className="flex items-center space-x-2 text-xs">
                    <Mail size={14} className="text-crm-500" />
                    <span>{customer.email}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-slate-400">
                    <Phone size={14} />
                    <span>{customer.phone_number}</span>
                  </div>
                </td>
                <td className="px-6 py-4">{customer.industry}</td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                    {customer.customer_type}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    customer.status === 'ACTIVE' 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : 'bg-slate-800 text-slate-400'
                  }`}>
                    {customer.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Customer Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h2 className="text-xl font-bold text-slate-100">Add New Customer</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-400">Full Name</label>
                <input 
                  type="text" required 
                  value={formData.full_name} 
                  onChange={e => setFormData({...formData, full_name: e.target.value})}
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
              <div>
                <label className="text-xs font-semibold text-slate-400">Phone Number</label>
                <input 
                  type="text" required 
                  value={formData.phone_number} 
                  onChange={e => setFormData({...formData, phone_number: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm text-slate-200 focus:outline-none focus:border-crm-500 mt-1"
                />
              </div>
              <div className="flex justify-end space-x-3 pt-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm text-slate-400 hover:text-slate-200">Cancel</button>
                <button type="submit" className="bg-crm-600 hover:bg-crm-700 text-white text-sm font-semibold px-4 py-2 rounded-lg">Save Customer</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
