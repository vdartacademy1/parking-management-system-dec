// src/services/api.js

// Base URL for backend (will change later)
const BASE_URL = "http://localhost:8000/api";

/* =========================
   BRANCH APIs
========================= */

export const getBranches = async () => {
  // later: fetch(`${BASE_URL}/branches/`)
  return [
    { id: 1, name: "Main Branch" },
    { id: 2, name: "IT Park Branch" }
  ];
};

/* =========================
   LOGIN APIs
========================= */

export const employeeLogin = async (data) => {
  // later: POST `${BASE_URL}/login/employee/`
  return { success: true, role: "employee" };
};

export const visitorLogin = async () => {
  return { success: true, role: "visitor" };
};

/* =========================
   EMPLOYEE APIs
========================= */

export const createEmployee = async (data) => {
  // later: POST `${BASE_URL}/employees/`
  return { success: true, employeeId: "EMP123" };
};

/* =========================
   SLOT APIs
========================= */

export const getSlots = async (vehicleType) => {
  // later: GET `${BASE_URL}/slots/?type=${vehicleType}`
  return [
    { id: 1, name: "Slot A", status: "available" },
    { id: 2, name: "Slot B", status: "occupied" }
  ];
};

/* =========================
   BOOKING APIs
========================= */

export const createBooking = async (data) => {
  // later: POST `${BASE_URL}/bookings/create/`
  return { success: true, bookingId: 101 };
};

export const cancelBooking = async (bookingId) => {
  // later: POST `${BASE_URL}/bookings/cancel/`
  return { success: true };
};

/* =========================
   DASHBOARD APIs
========================= */

export const getDashboardData = async () => {
  // later: GET `${BASE_URL}/dashboard/`
  return {
    name: "John Doe",
    passType: "Monthly",
    slotTime: "10:00 AM - 4:00 PM"
  };
};
