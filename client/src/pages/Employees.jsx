import React, { useState } from 'react';
import { Users, Building, Calendar, CheckCircle2, Clock } from 'lucide-react';

export const Employees = () => {
  const [employees] = useState([
    { id: 1, name: 'Sarah Jenkins', dept: 'Sales', designation: 'Senior Sales Manager', status: 'PRESENT', checkIn: '09:02 AM' },
    { id: 2, name: 'Michael Chen', dept: 'Engineering', designation: 'Lead Solutions Architect', status: 'PRESENT', checkIn: '08:55 AM' },
    { id: 3, name: 'Elena Rostova', dept: 'Support', designation: 'Customer Support Lead', status: 'PRESENT', checkIn: '09:15 AM' },
    { id: 4, name: 'David Kim', dept: 'Marketing', designation: 'Marketing Executive', status: 'LEAVE', checkIn: '-' },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Employee Directory & Attendance</h1>
          <p className="text-sm text-slate-400">Department structures, designations, and real-time attendance telemetry.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Staff', count: '24', color: 'from-blue-500 to-indigo-600' },
          { label: 'Present Today', count: '21', color: 'from-emerald-500 to-teal-600' },
          { label: 'On Leave', count: '3', color: 'from-amber-500 to-orange-600' },
          { label: 'Departments', count: '6', color: 'from-purple-500 to-pink-600' },
        ].map((s, idx) => (
          <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 font-semibold">{s.label}</p>
              <h3 className="text-2xl font-extrabold text-slate-100 mt-1">{s.count}</h3>
            </div>
            <div className={`w-3 h-10 rounded-full bg-gradient-to-b ${s.color}`}></div>
          </div>
        ))}
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-900/60 text-slate-400 uppercase text-xs border-b border-slate-800">
            <tr>
              <th className="px-6 py-4 font-semibold">Employee Name</th>
              <th className="px-6 py-4 font-semibold">Department</th>
              <th className="px-6 py-4 font-semibold">Designation</th>
              <th className="px-6 py-4 font-semibold">Check-In Time</th>
              <th className="px-6 py-4 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {employees.map((emp) => (
              <tr key={emp.id} className="hover:bg-slate-900/40 transition">
                <td className="px-6 py-4 font-semibold text-slate-100">{emp.name}</td>
                <td className="px-6 py-4 text-slate-300">{emp.dept}</td>
                <td className="px-6 py-4 text-slate-400">{emp.designation}</td>
                <td className="px-6 py-4 text-slate-400 flex items-center space-x-1">
                  <Clock size={14} className="text-slate-500" />
                  <span>{emp.checkIn}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    emp.status === 'PRESENT' 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  }`}>
                    {emp.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
