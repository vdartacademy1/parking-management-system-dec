import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function VisitorSlotPage() {
  const navigate = useNavigate();

  const [visitor, setVisitor] = useState({
    name: "",
    email: "",
    mobile: "",
  });

  const [slotData, setSlotData] = useState({
    slotId: "",
    startDate: "",
    endDate: "",
    startTime: "",
    endTime: "",
  });

  const [bikeCounts, setBikeCounts] = useState({
    B1: 0,
    B2: 0,
    B3: 0,
    B4: 0,
  });

  const handleVisitorChange = (e) => {
    setVisitor({ ...visitor, [e.target.name]: e.target.value });
  };

  const handleSlotChange = (e) => {
    setSlotData({ ...slotData, [e.target.name]: e.target.value });
  };

  /* ================= NORMAL / GUEST CAR ================= */
  const handleCarSelect = (slotId) => {
    setSlotData({ ...slotData, slotId });
  };

  /* ================= BIKE SLOT (A–D) ================= */
  const handleBikeSelect = (slot) => {
    if (bikeCounts[slot] >= 4) {
      alert("This bike slot is full");
      return;
    }

    const suffix = String.fromCharCode(65 + bikeCounts[slot]); // A-D
    const finalSlot = `${slot}${suffix}`;

    setBikeCounts({
      ...bikeCounts,
      [slot]: bikeCounts[slot] + 1,
    });

    setSlotData({ ...slotData, slotId: finalSlot });
  };

  const handleContinue = () => {
    for (let key in visitor) {
      if (!visitor[key]) {
        alert("Please fill all visitor details");
        return;
      }
    }

    for (let key in slotData) {
      if (!slotData[key]) {
        alert("Please fill all slot details");
        return;
      }
    }

    localStorage.setItem(
      "visitorPass",
      JSON.stringify({
        role: "VISITOR",
        visitor,
        ...slotData,
      })
    );

    navigate("/visitor-dashboard");

  };

  /* ================= SLOT DATA ================= */
  const normalCarSlots = ["C1", "C2", "C3", "C4"];
  const normalBikeSlots = ["B1", "B2", "B3", "B4"];

  const guestCarSlots = ["G-C1", "G-C2", "G-C3", "G-C4"];

  /* ================= STYLES ================= */
  const normalCarStyle = (active) => ({
    height: "95px",
    borderRadius: "18px",
    fontSize: "20px",
    fontWeight: "700",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    background: active
      ? "linear-gradient(135deg,#2563eb,#1e40af)"
      : "white",
    color: active ? "white" : "#1e293b",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  });

  const bikeStyle = (active) => ({
    height: "110px",
    borderRadius: "22px",
    fontWeight: "700",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: active
      ? "linear-gradient(135deg,#16a34a,#15803d)"
      : "white",
    color: active ? "white" : "#1e293b",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  });

  const guestStyle = (active) => ({
    height: "95px",
    borderRadius: "18px",
    fontSize: "20px",
    fontWeight: "700",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    background: active
      ? "linear-gradient(135deg,#f59e0b,#d97706)"
      : "linear-gradient(135deg,#fef3c7,#fde68a)",
    color: "#78350f",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  });

  return (
    <>
      <Navbar />

      <div className="hero">
        <div className="hero-card">
          <h2>Visitor Parking</h2>
          <p>Enter details and select parking slot</p>

          {/* VISITOR DETAILS */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "25px" }}>
            <input name="name" placeholder="Visitor Name" onChange={handleVisitorChange} />
            <input name="mobile" placeholder="Mobile Number" onChange={handleVisitorChange} />
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              style={{ gridColumn: "span 2" }}
              onChange={handleVisitorChange}
            />
          </div>

          {/* DATE */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "25px" }}>
            <input type="date" name="startDate" onChange={handleSlotChange} />
            <input type="date" name="endDate" onChange={handleSlotChange} />
          </div>

          {/* TIME */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "20px" }}>
            <input type="time" name="startTime" onChange={handleSlotChange} />
            <input type="time" name="endTime" onChange={handleSlotChange} />
          </div>

          {/* ================= NORMAL VISITOR PARKING ================= */}
          <div style={{ marginTop: "40px" }}>
            <h3>🚗 Normal Visitor Car Parking</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "20px", marginTop: "20px" }}>
              {normalCarSlots.map((slot) => (
                <div key={slot} style={normalCarStyle(slotData.slotId === slot)} onClick={() => handleCarSelect(slot)}>
                  {slot}
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: "40px" }}>
            <h3>🏍 Normal Visitor Bike Parking</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "20px", marginTop: "20px" }}>
              {normalBikeSlots.map((slot) => (
                <div key={slot} style={bikeStyle(slotData.slotId.startsWith(slot))} onClick={() => handleBikeSelect(slot)}>
                  <div style={{ fontSize: "22px" }}>{slot}</div>
                  <div style={{ fontSize: "14px" }}>{bikeCounts[slot]}/4 Bikes</div>
                </div>
              ))}
            </div>
          </div>

          {/* ================= GUEST / VIP PARKING ================= */}
          <div style={{ marginTop: "55px" }}>
            <h3 style={{ color: "#d97706" }}>⭐ Guest / VIP Parking</h3>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "20px", marginTop: "20px" }}>
              {guestCarSlots.map((slot) => (
                <div key={slot} style={guestStyle(slotData.slotId === slot)} onClick={() => handleCarSelect(slot)}>
                  {slot}
                </div>
              ))}
            </div>
          </div>

          <button
            className="primary-btn"
            style={{ marginTop: "50px", width: "100%" }}
            onClick={handleContinue}
          >
            Generate Visitor Pass
          </button>
        </div>
      </div>
    </>
  );
}

export default VisitorSlotPage;
