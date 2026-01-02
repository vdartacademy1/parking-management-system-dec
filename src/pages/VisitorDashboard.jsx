import Navbar from "../components/Navbar";

function VisitorDashboard() {
  const data = JSON.parse(localStorage.getItem("visitorPass"));

  if (!data) {
    return (
      <>
        <Navbar />
        <div className="hero">
          <div className="hero-card">
            <h2>No Visitor Pass Found</h2>
            <p>Please book a visitor slot first.</p>
          </div>
        </div>
      </>
    );
  }

  const { visitor, slotId, startDate, endDate, startTime, endTime } = data;

  return (
    <>
      <Navbar />

      <div className="hero">
        <div className="hero-card">

          {/* HEADER */}
          <div style={{ marginBottom: "35px", textAlign: "center" }}>
            <h1 style={{ fontSize: "38px", marginBottom: "8px" }}>
              Visitor Pass
            </h1>

            <div
              style={{
                display: "inline-block",
                padding: "8px 20px",
                borderRadius: "25px",
                background: "linear-gradient(135deg,#f59e0b,#d97706)",
                color: "#78350f",
                fontWeight: "700",
                letterSpacing: "1px",
              }}
            >
              GUEST / VIP
            </div>
          </div>

          {/* VISITOR INFO */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "20px",
              marginBottom: "45px",
            }}
          >
            <div className="dashboard-card" style={{ textAlign: "center" }}>
              <h4>Name</h4>
              <p>{visitor.name}</p>
            </div>

            <div className="dashboard-card" style={{ textAlign: "center" }}>
              <h4>Email</h4>
              <p>{visitor.email}</p>
            </div>

            <div className="dashboard-card" style={{ textAlign: "center" }}>
              <h4>Mobile</h4>
              <p>{visitor.mobile}</p>
            </div>
          </div>

          {/* PASS CARD */}
          <div
            style={{
              maxWidth: "520px",
              margin: "0 auto",
              padding: "35px",
              borderRadius: "30px",
              background: "linear-gradient(135deg,#f59e0b,#d97706)",
              color: "#78350f",
              boxShadow: "0 35px 70px rgba(217,119,6,0.45)",
            }}
          >
            <h3 style={{ textAlign: "center", marginBottom: "25px" }}>
              Visitor Parking Pass
            </h3>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "20px",
                fontSize: "16px",
                fontWeight: "600",
              }}
            >
              <div>
                <p>Slot ID</p>
                <p style={{ fontSize: "20px" }}>{slotId}</p>
              </div>

              <div>
                <p>Status</p>
                <p style={{ fontSize: "18px" }}>ACTIVE</p>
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
          </div>

        </div>
      </div>
    </>
  );
}

export default VisitorDashboard;
