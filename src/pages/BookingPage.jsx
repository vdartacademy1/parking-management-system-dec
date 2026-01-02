import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function BranchPage() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div className="hero">
        <div className="hero-card">
          <h1>Smart Parking Management</h1>
          <p>
            Find, reserve, and manage parking slots effortlessly with
            enterprise-grade reliability.
          </p>

          <select style={{ marginTop: "25px" }}>
            <option>Select Office Branch</option>
            <option>VDart Chennai</option>
            <option>VDart Bangalore</option>
            <option>VDart Hyderabad</option>
          </select>

          <button
            className="primary-btn"
            style={{ marginTop: "30px" }}
            onClick={() => navigate("/login")}
          >
            Continue
          </button>
        </div>
      </div>
    </>
  );
}

export default BranchPage;
