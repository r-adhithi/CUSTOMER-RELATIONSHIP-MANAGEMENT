import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Initial Mock Data to provide instant rich interactive view out-of-the-box
const initialCustomers = [
  { id: 1, full_name: "Acme Corp (John Doe)", company_name: "Acme Enterprise", email: "john@acme.com", phone_number: "+1-555-0192", industry: "Technology", status: "ACTIVE", customer_type: "ENTERPRISE", created_at: "2026-07-20" },
  { id: 2, full_name: "Apex Logistics (Sarah Connor)", company_name: "Apex Inc", email: "s.connor@apex.com", phone_number: "+1-555-0348", industry: "Logistics", status: "ACTIVE", customer_type: "SMB", created_at: "2026-07-25" },
  { id: 3, full_name: "Global Health (Dr. Robert)", company_name: "GlobalCare", email: "robert@globalcare.org", phone_number: "+1-555-0812", industry: "Healthcare", status: "INACTIVE", customer_type: "ENTERPRISE", created_at: "2026-07-28" },
];

const initialLeads = [
  { id: 101, title: "Cloud Migration Deal", contact_name: "Marcus Vance", company_name: "Vance Media", email: "marcus@vancemedia.com", lead_source: "WEBSITE", lead_score: 85, status: "QUALIFIED", notes: "Interested in enterprise plan." },
  { id: 102, title: "ERP Integration", contact_name: "Elena Rostova", company_name: "Rostova Tech", email: "elena@rostova.io", lead_source: "REFERRAL", lead_score: 92, status: "PROPOSAL_SENT", notes: "Sent technical spec sheet." },
  { id: 103, title: "Custom Security Audit", contact_name: "David Kim", company_name: "CyberShield", email: "dkim@cybershield.net", lead_source: "COLD_CALL", lead_score: 45, status: "NEW", notes: "Requires follow up next week." },
];

const initialDeals = [
  { id: 1, title: "Acme Cloud License Renewal", customer_name: "Acme Enterprise", amount: 120000, stage: "PROPOSAL", win_probability: 75, expected_close: "2026-08-15" },
  { id: 2, title: "Apex Fleet Software expansion", customer_name: "Apex Inc", amount: 45000, stage: "QUALIFIED", win_probability: 60, expected_close: "2026-08-20" },
  { id: 3, title: "GlobalCare Analytics Module", customer_name: "GlobalCare", amount: 280000, stage: "NEGOTIATION", win_probability: 90, expected_close: "2026-08-10" },
  { id: 4, title: "StartUp Incubator Package", customer_name: "Innovate Hub", amount: 15000, stage: "PROSPECT", win_probability: 30, expected_close: "2026-09-01" },
];

const crmSlice = createSlice({
  name: 'crm',
  initialState: {
    customers: initialCustomers,
    leads: initialLeads,
    deals: initialDeals,
    loading: false,
    error: null,
  },
  reducers: {
    addCustomer: (state, action) => {
      state.customers.unshift({ id: Date.now(), ...action.payload, created_at: new Date().toISOString().split('T')[0] });
    },
    addLead: (state, action) => {
      state.leads.unshift({ id: Date.now(), ...action.payload });
    },
    updateDealStage: (state, action) => {
      const { dealId, newStage } = action.payload;
      const deal = state.deals.find(d => d.id === dealId);
      if (deal) {
        deal.stage = newStage;
      }
    },
    convertLeadToCustomer: (state, action) => {
      const leadId = action.payload;
      const lead = state.leads.find(l => l.id === leadId);
      if (lead) {
        lead.status = "WON";
        state.customers.unshift({
          id: Date.now(),
          full_name: lead.contact_name,
          company_name: lead.company_name,
          email: lead.email,
          phone_number: lead.phone || "+1-555-0000",
          industry: "Software",
          status: "ACTIVE",
          customer_type: "SMB",
          created_at: new Date().toISOString().split('T')[0]
        });
      }
    }
  }
});

export const { addCustomer, addLead, updateDealStage, convertLeadToCustomer } = crmSlice.actions;
export default crmSlice.reducer;
