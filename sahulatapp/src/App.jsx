import React, { useState } from 'react';
import { CheckCircle2, Lock } from 'lucide-react';
import { supabase } from './lib/supabaseClient';
import Navbar from './components/Navbar';
import CustomerDashboard from './components/CustomerDashboard';
import ProviderDashboard from './components/ProviderDashboard';
import AdminDashboard from './components/AdminDashboard';
import BookingModal from './components/BookingModal';

import { INITIAL_SERVICES, INITIAL_PROVIDERS, INITIAL_BOOKINGS } from './data/mockData';

export default function App() {
  const [activeRole, setActiveRole] = useState('customer');
  const [activeProviderId, setActiveProviderId] = useState('prov-1');
  const [services] = useState(INITIAL_SERVICES);
  const [providers, setProviders] = useState(INITIAL_PROVIDERS);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [selectedService, setSelectedService] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const currentProvider = providers.find((p) => p.id === activeProviderId) || providers[0];

  // Handlers
  const handleCreateBooking = (service, formData) => {
    const newBooking = {
      id: `bk-${Math.floor(100 + Math.random() * 900)}`,
      customer_name: 'Ayesha Siddiqui',
      provider_id: null,
      provider_name: null,
      service_title: service.title,
      category: service.category,
      ...formData,
      total_price: service.base_price,
      status: 'pending',
      customer_rating: null,
    };
    setBookings([newBooking, ...bookings]);
    setSelectedService(null);
    showToast('Booking created! Waiting for an approved technician.');
  };

  const handleAcceptJob = (bookingId) => {
    if (currentProvider.approval_status !== 'approved') {
      showToast('RLS BLOCK: Unapproved providers cannot accept bookings.', 'error');
      return;
    }
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId
          ? { ...b, provider_id: currentProvider.id, provider_name: currentProvider.full_name, status: 'accepted' }
          : b
      )
    );
    showToast(`Job #${bookingId} accepted!`);
  };

  const handleCompleteJob = (bookingId) => {
    setBookings((prev) => prev.map((b) => (b.id === bookingId ? { ...b, status: 'completed' } : b)));
    showToast(`Job #${bookingId} completed!`);
  };

  const handleApplyProvider = (form) => {
    const newProv = {
      id: `prov-${Date.now()}`,
      ...form,
      approval_status: 'pending', 
    };
    setProviders([...providers, newProv]);
    setActiveProviderId(newProv.id);
    showToast('Application submitted! Status is pending Admin approval.');
  };

  const handleUpdateApproval = (providerId, status) => {
    setProviders((prev) =>
      prev.map((p) => (p.id === providerId ? { ...p, approval_status: status } : p))
    );
    showToast(`Provider status updated to ${status.toUpperCase()}`);
  };

  const handleRateBooking = (bookingId, rating) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, customer_rating: rating } : b))
    );
    showToast(`Rated ${rating}/5 stars!`);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        activeRole={activeRole}
        setActiveRole={setActiveRole}
        isLiveSupabase={Boolean(supabase)}
      />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-md">
          <div className={`flex items-start gap-3 p-4 rounded-xl shadow-lg text-white ${toast.type === 'error' ? 'bg-red-900' : 'bg-slate-900'}`}>
            {toast.type === 'error' ? <Lock className="w-5 h-5 text-red-400" /> : <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
            <p className="text-sm">{toast.message}</p>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeRole === 'customer' && (
          <CustomerDashboard
            services={services}
            bookings={bookings}
            approvedProvidersCount={providers.filter((p) => p.approval_status === 'approved').length}
            onSelectService={setSelectedService}
            onRateBooking={handleRateBooking}
          />
        )}

        {activeRole === 'provider' && (
          <ProviderDashboard
            providers={providers}
            currentProvider={currentProvider}
            setActiveProviderId={setActiveProviderId}
            bookings={bookings}
            onAcceptJob={handleAcceptJob}
            onCompleteJob={handleCompleteJob}
            onApplyProvider={handleApplyProvider}
          />
        )}

        {activeRole === 'admin' && (
          <AdminDashboard
            providers={providers}
            bookingsCount={bookings.length}
            onUpdateApproval={handleUpdateApproval}
          />
        )}
      </main>

      <BookingModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onSubmitBooking={handleCreateBooking}
      />
    </div>
  );
}







