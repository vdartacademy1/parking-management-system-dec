import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function SlotPage() {
  const navigate = useNavigate();

  // ✅ FIX: always take latest employee data
  const employee =
    JSON.parse(localStorage.getItem("currentEmployee")) ||
    JSON.parse(localStorage.getItem("employeeDetails"));

  /* -------------------- STATES -------------------- */

  const [slotData, setSlotData] = useState({
    slotId: "",
    startDate: "",
    endDate: "",
    startTime: "",
    endTime: "",
  });

  const [bikeCount, setBikeCount] = useState({
    B1: 0,
    B2: 0,
    B3: 0,
    B4: 0,
  });

  /* -------------------- AUTH GUARD -------------------- */

  useEffect(() => {
    if (!employee) {
      navigate("/employee-login");
    }
  }, [employee, navigate]);

  if (!employee) return null;

  /* -------------------- HANDLERS -------------------- */

  const handleChange = (e) => {
    setSlotData({ ...slotData, [e.target.name]: e.target.value });
  };

  const selectCar = (slotId) => {
    setSlotData({ ...slotData, slotId });
  };

  const selectBike = (slot) => {
    if (bikeCount[slot] >= 4) {
      alert("Bike slot full");
      return;
    }

    const suffix = String.fromCharCode(65 + bikeCount[slot]); // A-D
    const finalSlot = `${slot}${suffix}`;

    setBikeCount({ ...bikeCount, [slot]: bikeCount[slot] + 1 });
    setSlotData({ ...slotData, slotId: finalSlot });
  };

  const handleConfirm = () => {
    for (let key in slotData) {
      if (!slotData[key]) {
        alert("Please fill all slot details");
        return;
      }
    }

    // ✅ Save employee pass with CORRECT employee data
    localStorage.setItem(
      "employeePass",
      JSON.stringify({
        role: "EMPLOYEE",
        employee, // ← now correct employee (Malar etc.)
        ...slotData,
      })
    );

    navigate("/dashboard");
  };

  /* -------------------- DATA -------------------- */

  const carSlots = ["C1", "C2", "C3", "C4"];
  const bikeSlots = ["B1", "B2", "B3", "B4"];

  /* -------------------- UI -------------------- */

  return (
    <>
      <Navbar />

      <div className="hero">
        <div className="hero-card">
          <h2>Employee Slot Booking</h2>

          {/* DATE */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px",
            }}
          >
            <input type="date" name="startDate" onChange={handleChange} />
            <input type="date" name="endDate" onChange={handleChange} />
          </div>

          {/* TIME */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px",
              marginTop: "20px",
            }}
          >
            <input type="time" name="startTime" onChange={handleChange} />
            <input type="time" name="endTime" onChange={handleChange} />
          </div>

          {/* CAR SLOTS */}
          <h3 style={{ marginTop: "30px" }}>🚗 Car Slots</h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: "20px",
            }}
          >
            {carSlots.map((slot) => (
              <div
                key={slot}
                className="dashboard-card"
                style={{ cursor: "pointer", textAlign: "center" }}
                onClick={() => selectCar(slot)}
              >
                {slot}
              </div>
            ))}
          </div>

          {/* BIKE SLOTS */}
          <h3 style={{ marginTop: "30px" }}>🏍 Bike Slots</h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: "20px",
            }}
          >
            {bikeSlots.map((slot) => (
              <div
                key={slot}
                className="dashboard-card"
                style={{ cursor: "pointer", textAlign: "center" }}
                onClick={() => selectBike(slot)}
              >
                {slot} ({bikeCount[slot]}/4)
              </div>
            ))}
          </div>

          <button
            className="primary-btn"
            style={{ marginTop: "40px", width: "100%" }}
            onClick={handleConfirm}
          >
            Generate Employee Pass
          </button>
        </div>
      </div>
    </>
  );
}

export default SlotPage;
