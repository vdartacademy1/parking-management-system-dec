import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function EmployeeLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const employee = JSON.parse(
      localStorage.getItem("employeeDetails")
    );

    if (!employee) {
      alert("No employee registered yet");
      return;
    }

    if (
      employee.username !== username ||
      employee.password !== password
    ) {
      alert("Invalid username or password");
      return;
    }

    // ✅ mark as logged in
    localStorage.setItem(
      "currentEmployee",
      JSON.stringify(employee)
    );

    navigate("/dashboard");
  };

  return (
    <>
      <Navbar />
      <div className="hero">
        <div className="hero-card">
          <h2>Employee Login</h2>

          <input
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="primary-btn" onClick={handleLogin}>
            Login
          </button>
        </div>
      </div>
    </>
  );
}

export default EmployeeLogin;
