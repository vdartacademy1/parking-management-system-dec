import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function LoginPage() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div className="hero">
        <div className="hero-card">
          <h2>Employee / Visitor Login</h2>
          <p>Select how you want to continue</p>

          {/* EMPLOYEE */}
          <div style={{ marginTop: "30px" }}>
            <h3>Employee</h3>

            <button
              className="primary-btn"
              style={{ marginRight: "15px" }}
              onClick={() => navigate("/employee-details")}
            >
              New Employee
            </button>

            <button
              className="primary-btn"
              onClick={() => navigate("/employee-login")}
            >
              Existing Employee
            </button>
          </div>

          <hr style={{ margin: "40px 0" }} />

          {/* VISITOR */}
          <div>
            <h3>Visitor</h3>

            <button
              className="primary-btn"
              onClick={() => navigate("/visitor-slots")}
            >
              Continue as Visitor
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default LoginPage;
