import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import BranchPage from "./pages/BranchPage";
import LoginPage from "./pages/LoginPage";
import EmployeeDetails from "./pages/EmployeeDetails";
import SlotPage from "./pages/SlotPage";
import BookingPage from "./pages/BookingPage";
import Dashboard from "./pages/Dashboard";
import EmployeeLogin from "./pages/EmployeeLogin";
import VisitorSlotPage from "./pages/VisitorSlotPage";
import VisitorDashboard from "./pages/VisitorDashboard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<BranchPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/employee-details" element={<EmployeeDetails />} />
        <Route path="/slot-page" element={<SlotPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/employee-login" element={<EmployeeLogin />} />
        <Route path="/visitor-slots" element={<VisitorSlotPage />} />
        <Route path="/visitor-dashboard" element={<VisitorDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
