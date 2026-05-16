// Mock data store — replaces Oracle DB for Vercel demo deployment

export type Role = "Passenger" | "Driver" | "Admin";
export type BookingStatus = "Pending" | "Confirmed" | "Cancelled" | "Completed" | "Rejected";
export type RideStatus = "Active" | "Completed" | "Cancelled" | "Requested";
export type PaymentStatus = "Paid" | "Pending" | "Refunded" | "Failed";
export type VerificationStatus = "Pending" | "Verified" | "Rejected";
export type AccountStatus = "Active" | "Suspended" | "Deactivated";

export interface User {
  user_id: number;
  fullname: string;
  email: string;
  phone_no: string;
  role: Role;
  account_status: AccountStatus;
  password: string; // hashed in real app; plain for demo
  rating?: number;
  driver_id?: number;
  passenger_id?: number;
  admin_id?: number;
  verification_status?: VerificationStatus;
  preferred_payment_method?: string;
}

export interface Ride {
  ride_id: number;
  driver_id: number;
  driver_name: string;
  origin: string;
  destination: string;
  departure_time: string;
  available_seats: number;
  total_seats: number;
  fare_per_seat: number;
  ride_type: string;
  status: RideStatus;
  vehicle_model?: string;
}

export interface Booking {
  booking_id: number;
  ride_id: number;
  passenger_id: number;
  passenger_name: string;
  booking_status: BookingStatus;
  fare_amount: number;
  pickup_point: string;
  booked_at: string;
  origin: string;
  destination: string;
  departure_time: string;
  driver_name: string;
  payment_status?: PaymentStatus;
}

export interface Payment {
  payment_id: number;
  booking_id: number;
  payer_id: number;
  amount: number;
  payment_method: string;
  payment_status: PaymentStatus;
  created_at: string;
  origin: string;
  destination: string;
}

export interface Notification {
  notification_id: number;
  receiver_id: number;
  message: string;
  type: string;
  status: "Unread" | "Read";
  sent_at: string;
}

export interface Rating {
  rating_id: number;
  ride_id: number;
  rater_id: number;
  ratee_id: number;
  score: number;
  comment_text: string;
  created_at: string;
  rater_name: string;
}

export interface Document {
  document_id: number;
  driver_id: number;
  driver_name: string;
  document_type: string;
  file_url: string;
  upload_date: string;
  status: "Pending" | "Approved" | "Rejected";
}

// ── Seed Data ─────────────────────────────────────────────────────────────────

export const USERS: User[] = [
  {
    user_id: 1, fullname: "Admin Sara", email: "admin@scms.pk",
    phone_no: "0300-1234567", role: "Admin", account_status: "Active",
    password: "admin123", admin_id: 1,
  },
  {
    user_id: 2, fullname: "Ahmed Khan", email: "driver@scms.pk",
    phone_no: "0311-9876543", role: "Driver", account_status: "Active",
    password: "driver123", driver_id: 1, verification_status: "Verified", rating: 4.8,
  },
  {
    user_id: 3, fullname: "Zara Malik", email: "passenger@scms.pk",
    phone_no: "0321-5554321", role: "Passenger", account_status: "Active",
    password: "pass123", passenger_id: 1, rating: 5.0,
  },
  {
    user_id: 4, fullname: "Bilal Raza", email: "bilal@scms.pk",
    phone_no: "0333-1112233", role: "Driver", account_status: "Active",
    password: "driver456", driver_id: 2, verification_status: "Pending", rating: 4.2,
  },
  {
    user_id: 5, fullname: "Nida Hussain", email: "nida@scms.pk",
    phone_no: "0345-9988776", role: "Passenger", account_status: "Active",
    password: "pass456", passenger_id: 2, rating: 4.5,
  },
];

export const RIDES: Ride[] = [
  {
    ride_id: 1, driver_id: 1, driver_name: "Ahmed Khan",
    origin: "Faisalabad", destination: "Lahore",
    departure_time: "2026-06-01 08:00", available_seats: 3, total_seats: 4,
    fare_per_seat: 450, ride_type: "Regular", status: "Active", vehicle_model: "Honda Civic",
  },
  {
    ride_id: 2, driver_id: 1, driver_name: "Ahmed Khan",
    origin: "Lahore", destination: "Islamabad",
    departure_time: "2026-06-02 09:30", available_seats: 2, total_seats: 4,
    fare_per_seat: 600, ride_type: "Ladies Only", status: "Active", vehicle_model: "Honda Civic",
  },
  {
    ride_id: 3, driver_id: 2, driver_name: "Bilal Raza",
    origin: "Rawalpindi", destination: "Faisalabad",
    departure_time: "2026-06-03 07:00", available_seats: 1, total_seats: 4,
    fare_per_seat: 500, ride_type: "Regular", status: "Active", vehicle_model: "Toyota Corolla",
  },
  {
    ride_id: 4, driver_id: 1, driver_name: "Ahmed Khan",
    origin: "Faisalabad", destination: "Multan",
    departure_time: "2026-05-10 06:00", available_seats: 0, total_seats: 4,
    fare_per_seat: 350, ride_type: "Regular", status: "Completed", vehicle_model: "Honda Civic",
  },
];

export const BOOKINGS: Booking[] = [
  {
    booking_id: 1, ride_id: 4, passenger_id: 1, passenger_name: "Zara Malik",
    booking_status: "Completed", fare_amount: 350, pickup_point: "GT Road",
    booked_at: "2026-05-09 14:22", origin: "Faisalabad", destination: "Multan",
    departure_time: "2026-05-10 06:00", driver_name: "Ahmed Khan", payment_status: "Paid",
  },
  {
    booking_id: 2, ride_id: 1, passenger_id: 1, passenger_name: "Zara Malik",
    booking_status: "Confirmed", fare_amount: 450, pickup_point: "Canal Road",
    booked_at: "2026-05-15 09:10", origin: "Faisalabad", destination: "Lahore",
    departure_time: "2026-06-01 08:00", driver_name: "Ahmed Khan", payment_status: "Pending",
  },
  {
    booking_id: 3, ride_id: 1, passenger_id: 2, passenger_name: "Nida Hussain",
    booking_status: "Pending", fare_amount: 450, pickup_point: "Millat Road",
    booked_at: "2026-05-16 10:00", origin: "Faisalabad", destination: "Lahore",
    departure_time: "2026-06-01 08:00", driver_name: "Ahmed Khan",
  },
];

export const PAYMENTS: Payment[] = [
  {
    payment_id: 1, booking_id: 1, payer_id: 3, amount: 350,
    payment_method: "JazzCash", payment_status: "Paid",
    created_at: "2026-05-10 08:30", origin: "Faisalabad", destination: "Multan",
  },
];

export const NOTIFICATIONS: Notification[] = [
  {
    notification_id: 1, receiver_id: 2, message: "Your driver account has been verified! You can now create rides. 🚗",
    type: "System", status: "Unread", sent_at: "2026-05-14 10:00",
  },
  {
    notification_id: 2, receiver_id: 3, message: "✅ Your booking #2 for Faisalabad → Lahore has been CONFIRMED!",
    type: "Booking", status: "Unread", sent_at: "2026-05-15 09:15",
  },
  {
    notification_id: 3, receiver_id: 3, message: "Refund of Rs.350 processed for payment #1.",
    type: "Payment", status: "Read", sent_at: "2026-05-12 14:00",
  },
];

export const RATINGS: Rating[] = [
  {
    rating_id: 1, ride_id: 4, rater_id: 3, ratee_id: 2,
    score: 5, comment_text: "Very punctual and polite driver!", created_at: "2026-05-10 10:00", rater_name: "Zara Malik",
  },
  {
    rating_id: 2, ride_id: 4, rater_id: 2, ratee_id: 3,
    score: 5, comment_text: "Great passenger, very cooperative.", created_at: "2026-05-10 10:15", rater_name: "Ahmed Khan",
  },
];

export const DOCUMENTS: Document[] = [
  {
    document_id: 1, driver_id: 1, driver_name: "Ahmed Khan",
    document_type: "Driving Licence", file_url: "/docs/licence_ahmed.pdf",
    upload_date: "2026-05-01", status: "Approved",
  },
  {
    document_id: 2, driver_id: 2, driver_name: "Bilal Raza",
    document_type: "CNIC", file_url: "/docs/cnic_bilal.pdf",
    upload_date: "2026-05-13", status: "Pending",
  },
  {
    document_id: 3, driver_id: 2, driver_name: "Bilal Raza",
    document_type: "Vehicle Registration", file_url: "/docs/reg_bilal.pdf",
    upload_date: "2026-05-13", status: "Pending",
  },
];

// ── Demo credentials shown on login page ──────────────────────────────────────
export const DEMO_CREDS = [
  { role: "Admin",     email: "admin@scms.pk",     password: "admin123"  },
  { role: "Driver",    email: "driver@scms.pk",     password: "driver123" },
  { role: "Passenger", email: "passenger@scms.pk",  password: "pass123"   },
];
