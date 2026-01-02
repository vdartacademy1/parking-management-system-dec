import Navbar from "../components/Navbar";

function Dashboard() {
  const data = JSON.parse(localStorage.getItem("employeePass"));

  if (!data) {
    return (
      <>
        <Navbar />
        <div className="hero">
          <div className="hero-card">
            <h2>No Employee Pass Found</h2>
            <p>Please book a slot first.</p>
          </div>
        </div>
      </>
    );
  }

  const { employee, slotId, startDate, endDate, startTime, endTime } = data;

  const handleArrived = () => {
    console.log("Mark arrived:", employee.employeeId);
    alert("Arrival marked (backend integration later)");
  };

  const handleExtend = () => {
    console.log("Extend timing request:", employee.employeeId);
    alert("Extension request sent for admin approval");
  };

  const handleCancel = () => {
    console.log("Cancel pass request:", employee.employeeId);
    alert("Pass cancellation request sent");
  };

  return (
    <>
      <Navbar />
      <div className="hero">
        <div className="hero-card">

          <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
            Employee Parking Pass
          </h1>

          {/* EMPLOYEE INFO */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "20px",
              marginBottom: "40px",
            }}
          >
            <div className="dashboard-card">
              <h4>Name</h4>
              <p>{employee.name}</p>
            </div>

            <div className="dashboard-card">
              <h4>Employee ID</h4>
              <p>{employee.employeeId}</p>
            </div>

            <div className="dashboard-card">
              <h4>Vehicle</h4>
              <p>{employee.vehicleType}</p>
            </div>
          </div>

          {/* PASS CARD */}
          <div
            style={{
              maxWidth: "520px",
              margin: "0 auto",
              padding: "35px",
              borderRadius: "30px",
              background: "linear-gradient(135deg,#2563eb,#1e40af)",
              color: "white",
            }}
          >
            <h3 style={{ textAlign: "center", marginBottom: "25px" }}>
              Employee Parking Pass
            </h3>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "20px",
              }}
            >
              <div>
                <p>Slot</p>
                <p style={{ fontSize: "20px" }}>{slotId}</p>
              </div>

              <div>
                <p>Status</p>
                <p>ACTIVE</p>
              </div>

              <div>
                <p>Valid From</p>
                <p>{startDate}</p>
              </div>

              <div>
                <p>Valid Until</p>
                <p>{endDate}</p>
              </div>

              <div>
                <p>Start Time</p>
                <p>{startTime}</p>
              </div>

              <div>
                <p>End Time</p>
                <p>{endTime}</p>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div style={{ marginTop: "30px", display: "grid", gap: "15px" }}>
              <button
                style={primaryBtn}
                onClick={handleArrived}
              >
                Mark Arrived
              </button>

              <button
                style={secondaryBtn}
                onClick={handleExtend}
              >
                Extend Timing
              </button>

              <button
                style={dangerBtn}
                onClick={handleCancel}
              >
                Cancel Pass
              </button>
            </div>

          </div>

        </div>
      </div>
    </>
  );
}

export default Dashboard;

/* -------- BUTTON STYLES -------- */

const primaryBtn = {
  padding: "14px",
  borderRadius: "12px",
  border: "none",
  fontSize: "16px",
  fontWeight: "700",
  cursor: "pointer",
  background: "white",
  color: "#1e40af",
};

const secondaryBtn = {
  padding: "14px",
  borderRadius: "12px",
  border: "none",
  fontSize: "16px",
  fontWeight: "700",
  cursor: "pointer",
  background: "#fbbf24",
  color: "#78350f",
};

const dangerBtn = {
  padding: "14px",
  borderRadius: "12px",
  border: "none",
  fontSize: "16px",
  fontWeight: "700",
  cursor: "pointer",
  background: "#dc2626",
  color: "white",
};
