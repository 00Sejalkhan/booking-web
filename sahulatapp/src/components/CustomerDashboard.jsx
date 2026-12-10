import React, { useState } from 'react';
import { ShieldCheck, Clock, ArrowRight, Calendar, MapPin, Star } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function CustomerDashboard({
  services,
  bookings,
  approvedProvidersCount,
  onSelectService,
  onRateBooking,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', 'AC & Cooling', 'Electrical', 'Plumbing', 'Cleaning'];

  const filteredServices =
    selectedCategory === 'All'
      ? services
      : services.filter((s) => s.category === selectedCategory);

  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 rounded-3xl p-8 text-white shadow-xl">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider bg-white/15 px-3 py-1 rounded-full mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
            100% CNIC-Verified Professionals
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">
            Ghar ke har kaam ki <span className="text-emerald-300">Sahulat</span>, ab ek click par.
          </h1>
          <div className="flex flex-wrap gap-2 mt-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-white text-emerald-900 shadow-md'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-slate-900">Available Services</h2>
          <span className="text-sm text-slate-500">{approvedProvidersCount} Verified Specialists</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((srv) => (
            <div
              key={srv.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700">
                    {srv.category}
                  </span>
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {srv.duration_mins} mins
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{srv.title}</h3>
                <p className="text-sm text-slate-600 mb-6">{srv.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block">Starting from</span>
                  <span className="text-lg font-bold text-slate-900">
                    Rs. {srv.base_price.toLocaleString()}
                  </span>
                </div>
                <button
                  onClick={() => onSelectService(srv)}
                  className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl"
                >
                  Book Now <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* My Bookings */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4">My Service Bookings</h2>
        <div className="space-y-4">
          {bookings.map((bk) => (
            <div
              key={bk.id}
              className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <span className="font-bold text-slate-900">{bk.service_title}</span>
                  <StatusBadge status={bk.status} />
                </div>
                <p className="text-xs text-slate-600 flex flex-wrap gap-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {bk.scheduled_date} at {bk.scheduled_time}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {bk.address}
                  </span>
                </p>
                <p className="text-xs font-medium text-slate-700 pt-1">
                  Technician:{' '}
                  {bk.provider_name ? (
                    <span className="text-emerald-700 font-semibold">{bk.provider_name} ✓</span>
                  ) : (
                    <span className="text-amber-600">Waiting for approval...</span>
                  )}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <span className="font-bold text-slate-900">Rs. {bk.total_price.toLocaleString()}</span>
                {bk.status === 'completed' && (
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => onRateBooking(bk.id, star)}
                        className={(bk.customer_rating || 0) >= star ? 'text-amber-400' : 'text-slate-300'}
                      >
                        <Star className="w-4 h-4 fill-current" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}












