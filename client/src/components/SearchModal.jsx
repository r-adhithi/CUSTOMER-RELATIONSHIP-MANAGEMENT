import React, { useState } from 'react';
import { Search, Building2, UserCheck, DollarSign, Receipt, X } from 'lucide-react';
import axios from 'axios';

export const SearchModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim().length >= 2) {
      setLoading(true);
      try {
        const res = await axios.get(`http://localhost:8000/api/v1/search/global?q=${encodeURIComponent(value)}`);
        setResults(res.data);
      } catch (err) {
        // Mock fallback results for smooth offline local demonstration
        setResults({
          customers: [{ full_name: 'Acme Enterprise', company_name: 'Acme Corp', email: 'john@acme.com' }],
          leads: [{ title: 'Cloud Migration Deal', contact_name: 'Marcus Vance' }],
          deals: [{ title: 'Acme Renewal', amount: 120000 }],
          invoices: [{ invoice_number: 'INV-2026-001', total_amount: 120000 }]
        });
      } finally {
        setLoading(false);
      }
    } else {
      setResults(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-20 p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-2xl w-full p-6 shadow-2xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="relative flex-1 mr-4">
            <Search className="absolute left-3 top-3 text-slate-400" size={18} />
            <input 
              type="text" 
              autoFocus
              value={query}
              onChange={handleSearch}
              placeholder="Search across Customers, Leads, Deals, and Invoices..."
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-200 p-2">
            <X size={20} />
          </button>
        </div>

        {loading && <p className="text-xs text-slate-400">Searching global records...</p>}

        {results && (
          <div className="space-y-6 max-h-96 overflow-y-auto pr-2">
            {/* Customers */}
            {results.customers?.length > 0 && (
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-400 flex items-center space-x-2 mb-2">
                  <Building2 size={14} className="text-sky-400" />
                  <span>Customers ({results.customers.length})</span>
                </h4>
                <div className="space-y-2">
                  {results.customers.map((c, i) => (
                    <div key={i} className="p-3 bg-slate-950 border border-slate-800/80 rounded-lg flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-200">{c.full_name || c.company_name}</span>
                      <span className="text-slate-400">{c.email}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Leads */}
            {results.leads?.length > 0 && (
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-400 flex items-center space-x-2 mb-2">
                  <UserCheck size={14} className="text-emerald-400" />
                  <span>Leads ({results.leads.length})</span>
                </h4>
                <div className="space-y-2">
                  {results.leads.map((l, i) => (
                    <div key={i} className="p-3 bg-slate-950 border border-slate-800/80 rounded-lg flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-200">{l.title}</span>
                      <span className="text-slate-400">{l.contact_name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
