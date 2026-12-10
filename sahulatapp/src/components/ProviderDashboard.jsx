import React, { useState } from 'react';
import { Lock, Plus } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function ProviderDashboard({
  providers,
  currentProvider,
  setActiveProviderId,
  bookings,
  onAcceptJob,
  onCompleteJob,
  onApplyProvider,
}) {
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [providerForm, setProviderForm] = useState({
    full_name: '',
    phone: '',
    category: 'AC & Cooling',
    experience_years: 3,
    cnic_number: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onApplyProvider(providerForm);
    setShowApplyForm(false);
    setProviderForm({ full_name: '', phone: '', category: 'AC & Cooling', experience_years: 3, cnic_number: '' });
  };

  return (
    <div className="space-y-8">
      {/* Switcher Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-xl font-bold text-slate-900">Provider Workspace</h1>
            <StatusBadge status={currentProvider.approval_status} />
          </div>
          <p className="text-sm text-slate-600">
            Switch between Approved & Pending providers to test Database RLS security.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={currentProvider.id}
            onChange={(e) => setActiveProviderId(e.target.value)}
            className="text-sm border border-slate-300 rounded-xl px-3 py-2 bg-white font-medium"
          >
            {providers.map((p) => (
              <option key={p.id} value={p.id}>
                {p.full_name} ({p.category} — {p.approval_status})
              </option>
            ))}
          </select>

          <button
            onClick={() => setShowApplyForm(!showApplyForm)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold bg-slate-900 text-white px-4 py-2 rounded-xl"
          >
            <Plus className="w-4 h-4" /> Register New Technician
          </button>
        </div>
      </div>

      {/* RLS Warning for Unapproved Providers */}
      {currentProvider.approval_status !== 'approved' && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-start gap-3">
          <Lock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-bold text-amber-900">Account Pending Admin Verification</h3>
            <p className="text-xs text-amber-800 mt-1">
              PostgreSQL RLS blocks unapproved providers from accepting jobs until Admin verifies CNIC.
            </p>
          </div>
        </div>
      )}

      {/* Application Form */}
      {showApplyForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <h3 className="text-lg font-bold text-slate-900">Apply as a Sahulat Partner</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <input
              required
              placeholder="Full Name"
              value={providerForm.full_name}
              onChange={(e) => setProviderForm({ ...providerForm, full_name: e.target.value })}
              className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
            />
            <input
              required
              placeholder="Phone (03XX-XXXXXXX)"
              value={providerForm.phone}
              onChange={(e) => setProviderForm({ ...providerForm, phone: e.target.value })}
              className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
            />
            <input
              required
              placeholder="CNIC (42101-XXXXXXX-X)"
              value={providerForm.cnic_number}
              onChange={(e) => setProviderForm({ ...providerForm, cnic_number: e.target.value })}
              className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
            />
            <select
              value={providerForm.category}
              onChange={(e) => setProviderForm({ ...providerForm, category: e.target.value })}
              className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
            >
              <option value="AC & Cooling">AC & Cooling</option>
              <option value="Electrical">Electrical</option>
              <option value="Plumbing">Plumbing</option>
              <option value="Cleaning">Cleaning</option>
            </select>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowApplyForm(false)} className="px-4 py-2 text-sm text-slate-600">
              Cancel
            </button>
            <button type="submit" className="bg-emerald-600 text-white text-sm font-semibold px-5 py-2 rounded-xl">
              Submit Application
            </button>
          </div>
        </form>
      )}

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Open Jobs */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">
            Open Requests ({bookings.filter((b) => b.status === 'pending').length})
          </h2>
          <div className="space-y-4">
            {bookings
              .filter((b) => b.status === 'pending')
              .map((job) => (
                <div key={job.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                        {job.category}
                      </span>
                      <h4 className="font-bold text-slate-900 mt-1">{job.service_title}</h4>
                    </div>
                    <span className="font-bold text-emerald-700">Rs. {job.total_price.toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    <strong>Customer:</strong> {job.customer_name} • <strong>Address:</strong> {job.address}
                  </p>
                  <button
                    onClick={() => onAcceptJob(job.id)}
                    className="w-full py-2.5 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 text-white"
                  >
                    Accept Job
                  </button>
                </div>
              ))}
          </div>
        </div>

        {/* Assigned Jobs */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">
            My Assigned Jobs ({currentProvider.full_name})
          </h2>
          <div className="space-y-4">
            {bookings
              .filter((b) => b.provider_id === currentProvider.id)
              .map((job) => (
                <div key={job.id} className="p-4 rounded-xl border border-slate-200 space-y-3">
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-slate-900">{job.service_title}</h4>
                    <StatusBadge status={job.status} />
                  </div>
                  <p className="text-xs text-slate-600">{job.customer_name} — {job.address}</p>
                  {job.status === 'accepted' && (
                    <button
                      onClick={() => onCompleteJob(job.id)}
                      className="w-full py-2 rounded-xl text-sm font-semibold bg-slate-900 text-white"
                    >
                      Mark Job Completed
                    </button>
                  )}
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}