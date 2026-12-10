import React from 'react';
import { Phone, Check, X } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function AdminDashboard({ providers, bookingsCount, onUpdateApproval }) {
  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <span className="text-xs font-semibold text-slate-500 uppercase">Pending Approvals</span>
          <p className="text-3xl font-bold text-amber-600 mt-1">
            {providers.filter((p) => p.approval_status === 'pending').length}
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <span className="text-xs font-semibold text-slate-500 uppercase">Verified Providers</span>
          <p className="text-3xl font-bold text-emerald-600 mt-1">
            {providers.filter((p) => p.approval_status === 'approved').length}
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <span className="text-xs font-semibold text-slate-500 uppercase">Total Bookings</span>
          <p className="text-3xl font-bold text-slate-900 mt-1">{bookingsCount}</p>
        </div>
      </div>

      {/* Verification Queue */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-lg font-bold text-slate-900">Provider Verification Queue</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-6 font-semibold">Technician</th>
                <th className="py-3.5 px-6 font-semibold">Category</th>
                <th className="py-3.5 px-6 font-semibold">CNIC</th>
                <th className="py-3.5 px-6 font-semibold">Status</th>
                <th className="py-3.5 px-6 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {providers.map((prov) => (
                <tr key={prov.id} className="hover:bg-slate-50/70">
                  <td className="py-4 px-6">
                    <div className="font-bold text-slate-900">{prov.full_name}</div>
                    <div className="text-xs text-slate-500 flex items-center gap-1">
                      <Phone className="w-3 h-3" /> {prov.phone}
                    </div>
                  </td>
                  <td className="py-4 px-6">{prov.category}</td>
                  <td className="py-4 px-6 font-mono text-xs">{prov.cnic_number}</td>
                  <td className="py-4 px-6">
                    <StatusBadge status={prov.approval_status} />
                  </td>
                  <td className="py-4 px-6 text-right space-x-2">
                    {prov.approval_status !== 'approved' && (
                      <button
                        onClick={() => onUpdateApproval(prov.id, 'approved')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700"
                      >
                        <Check className="w-3.5 h-3.5" /> Approve
                      </button>
                    )}
                    {prov.approval_status !== 'rejected' && (
                      <button
                        onClick={() => onUpdateApproval(prov.id, 'rejected')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-50 text-red-700 border border-red-200"
                      >
                        <X className="w-3.5 h-3.5" /> Reject
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}















