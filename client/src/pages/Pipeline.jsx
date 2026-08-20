import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { DollarSign, Clock, CheckCircle2 } from 'lucide-react';
import { updateDealStage } from '../redux/slices/crmSlice';

const STAGES = [
  { id: 'PROSPECT', title: 'Prospect', color: 'border-blue-500' },
  { id: 'QUALIFIED', title: 'Qualified', color: 'border-indigo-500' },
  { id: 'PROPOSAL', title: 'Proposal Sent', color: 'border-amber-500' },
  { id: 'NEGOTIATION', title: 'Negotiation', color: 'border-purple-500' },
  { id: 'CLOSED_WON', title: 'Closed Won', color: 'border-emerald-500' },
];

export const Pipeline = () => {
  const { deals } = useSelector((state) => state.crm);
  const dispatch = useDispatch();

  const handleStageAdvance = (dealId, currentStage) => {
    const currentIndex = STAGES.findIndex(s => s.id === currentStage);
    if (currentIndex < STAGES.length - 1) {
      const nextStage = STAGES[currentIndex + 1].id;
      dispatch(updateDealStage({ dealId, newStage: nextStage }));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Interactive Sales Pipeline</h1>
          <p className="text-sm text-slate-400">Kanban stage progression, opportunity tracking, and expected win probabilities.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 overflow-x-auto pb-4">
        {STAGES.map((stage) => {
          const stageDeals = deals.filter((d) => d.stage === stage.id);
          const stageTotal = stageDeals.reduce((sum, d) => sum + d.amount, 0);

          return (
            <div key={stage.id} className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col min-w-[240px]">
              {/* Stage Header */}
              <div className={`border-l-4 ${stage.color} pl-3 py-1 mb-4 flex items-center justify-between`}>
                <div>
                  <h3 className="font-bold text-slate-200 text-sm">{stage.title}</h3>
                  <p className="text-xs text-slate-400 font-semibold">${stageTotal.toLocaleString()}</p>
                </div>
                <span className="w-5 h-5 rounded-full bg-slate-800 text-xs font-bold flex items-center justify-center text-slate-400">
                  {stageDeals.length}
                </span>
              </div>

              {/* Deal Cards */}
              <div className="space-y-3 flex-1">
                {stageDeals.map((deal) => (
                  <div key={deal.id} className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-lg p-3 space-y-2 shadow-sm transition">
                    <h4 className="font-semibold text-slate-100 text-sm leading-snug">{deal.title}</h4>
                    <p className="text-xs text-slate-400">{deal.customer_name}</p>

                    <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-800/80">
                      <span className="font-extrabold text-emerald-400">${deal.amount.toLocaleString()}</span>
                      <span className="text-slate-500 font-medium">{deal.win_probability}% win</span>
                    </div>

                    {stage.id !== 'CLOSED_WON' && (
                      <button 
                        onClick={() => handleStageAdvance(deal.id, deal.stage)}
                        className="w-full mt-2 bg-slate-800 hover:bg-crm-600 text-slate-300 hover:text-white text-xs font-medium py-1.5 rounded transition"
                      >
                        Advance Stage →
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
