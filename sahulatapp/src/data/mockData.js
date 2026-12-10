export const INITIAL_SERVICES = [
  {
    id: 'srv-1',
    title: 'AC General Service & Gas Check',
    category: 'AC & Cooling',
    description: 'Indoor/outdoor coil jet wash, filter cleaning, and cooling pressure test.',
    base_price: 2500,
    duration_mins: 90,
  },
  {
    id: 'srv-2',
    title: 'Split AC Mounting & Installation',
    category: 'AC & Cooling',
    description: 'Heavy-duty bracket mounting, drainage alignment, and gas locking.',
    base_price: 3800,
    duration_mins: 120,
  },
  {
    id: 'srv-3',
    title: 'UPS & Breaker Panel Repair',
    category: 'Electrical',
    description: 'Short-circuit troubleshooting, DB box balancing, and inverter setup.',
    base_price: 1500,
    duration_mins: 60,
  },
  {
    id: 'srv-4',
    title: 'Concealed Pipe & Mixer Repair',
    category: 'Plumbing',
    description: 'Washroom leakage fix, geyser valve replacement, and pressure pump check.',
    base_price: 1400,
    duration_mins: 60,
  },
  {
    id: 'srv-5',
    title: 'Deep Sofa & Kitchen Cleaning',
    category: 'Cleaning',
    description: 'Steam sanitization, grease removal, and stain extraction.',
    base_price: 4500,
    duration_mins: 180,
  },
];

export const INITIAL_PROVIDERS = [
  {
    id: 'prov-1',
    full_name: 'Kamran Ahmed',
    phone: '0300-8291044',
    role: 'provider',
    category: 'AC & Cooling',
    city: 'Karachi',
    experience_years: 6,
    hourly_rate: 2500,
    cnic_number: '42101-7382910-1',
    approval_status: 'approved',
    is_available: true,
    rating: 4.9,
  },
  {
    id: 'prov-2',
    full_name: 'Bilal Raza',
    phone: '0321-4490122',
    role: 'provider',
    category: 'Electrical',
    city: 'Karachi',
    experience_years: 4,
    hourly_rate: 1500,
    cnic_number: '42201-9918273-5',
    approval_status: 'approved',
    is_available: true,
    rating: 4.8,
  },
  {
    id: 'prov-3',
    full_name: 'Usman Tariq',
    phone: '0333-1129384',
    role: 'provider',
    category: 'AC & Cooling',
    city: 'Karachi',
    experience_years: 2,
    hourly_rate: 2200,
    cnic_number: '42301-5544332-9',
    approval_status: 'pending',
    is_available: true,
    rating: 5.0,
  },
];

export const INITIAL_BOOKINGS = [
  {
    id: 'bk-101',
    customer_id: 'cust-1',
    customer_name: 'Ayesha Siddiqui',
    provider_id: 'prov-1',
    provider_name: 'Kamran Ahmed',
    service_id: 'srv-1',
    service_title: 'AC General Service & Gas Check',
    category: 'AC & Cooling',
    scheduled_date: '2026-12-10',
    scheduled_time: '02:00 PM',
    address: 'Block 4, Gulshan-e-Iqbal, Karachi',
    total_price: 2500,
    status: 'accepted',
    customer_rating: null,
  },
  {
    id: 'bk-102',
    customer_id: 'cust-1',
    customer_name: 'Ayesha Siddiqui',
    provider_id: null,
    provider_name: null,
    service_id: 'srv-3',
    service_title: 'UPS & Breaker Panel Repair',
    category: 'Electrical',
    scheduled_date: '2026-12-11',
    scheduled_time: '11:00 AM',
    address: 'Scheme 33, Sector 18-A, Karachi',
    total_price: 1500,
    status: 'pending',
    customer_rating: null,
  },
];





















