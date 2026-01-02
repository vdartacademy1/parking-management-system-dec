import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function EmployeeDetails() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",        // ✅ added
    password: "",        // ✅ added
    name: "",
    employeeId: "",
    email: "",
    phone: "",
    vehicleType: "",
    passType: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleContinue = () => {
    for (let key in form) {
      if (!form[key]) {
        alert("Please fill all fields");
        return;
      }
    }

    // ✅ EXACTLY AS YOU HAD – just stores more fields now
    localStorage.setItem("employeeDetails", JSON.stringify(form));

    // ✅ DIRECT TO SLOT PAGE (NO LOGIN STEP)
    navigate("/slot-page");
  };

  return (
    <>
      <Navbar />
      <div className="hero">
        <div className="hero-card">
          <h2>New Employee Details</h2>

          {/* ✅ ONLY NEW FIELDS */}
          <input
            name="username"
            placeholder="Username"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />

          {/* YOUR ORIGINAL FIELDS */}
          <input
            name="name"
            placeholder="Employee Name"
            onChange={handleChange}
          />

          <input
            name="employeeId"
            placeholder="Employee ID"
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
          />

          <select name="vehicleType" onChange={handleChange} defaultValue="">
            <option value="" disabled>
              Select Vehicle Type
            </option>
            <option value="car">Car</option>
            <option value="bike">Bike</option>
          </select>

          <select name="passType" onChange={handleChange} defaultValue="">
            <option value="" disabled>
              Select Pass Type
            </option>
            <option value="daily">Daily</option>
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
          </select>

          <button className="primary-btn" onClick={handleContinue}>
            Continue to Slot Selection
          </button>
        </div>
      </div>
    </>
  );
}

export default EmployeeDetails;
