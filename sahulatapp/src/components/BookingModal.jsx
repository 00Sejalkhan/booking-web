import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function BookingModal({ service, onClose, onSubmitBooking }) {
  const [formData, setFormData] = useState({
    scheduled_date: '2026-12-12',
    scheduled_time: '04:00 PM',
    address: '',
    notes: '',
  });

  if (!service) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitBooking(service, formData);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-5">
        <div className="flex items-start justify-between">
          <div>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md">
              {service.category}
            </span>
            <h3 className="text-lg font-bold text-slate-900 mt-1">{service.title}</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Date</label>
              <input
                type="date"
                required
                value={formData.scheduled_date}
                onChange={(e) => setFormData({ ...formData, scheduled_date: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Time Slot</label>
              <select
                value={formData.scheduled_time}
                onChange={(e) => setFormData({ ...formData, scheduled_time: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
              >
                <option>10:00 AM</option>
                <option>01:00 PM</option>
                <option>04:00 PM</option>
                <option>07:00 PM</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Home Address</label>
            <input
              type="text"
              required
              placeholder="House #, Street, Area, Karachi"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Issue Details</label>
            <textarea
              rows="2"
              placeholder="e.g. Split AC cooling kam kar raha hai..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
            />
          </div>

          <div className="bg-slate-50 p-3.5 rounded-xl flex items-center justify-between border border-slate-200">
            <span className="text-sm text-slate-600">Service Charges</span>
            <span className="text-lg font-bold text-emerald-700">
              Rs. {service.base_price.toLocaleString()}
            </span>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm"
          >
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
}






