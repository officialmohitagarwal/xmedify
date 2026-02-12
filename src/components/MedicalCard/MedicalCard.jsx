import { useState } from "react";

const MedicalCard = ({ hospital }) => {
  const [showBooking, setShowBooking] = useState(false);

  const handleBooking = (time) => {
    const booking = {
      ...hospital,
      bookingDate: "Today",
      bookingTime: time,
    };

    const existing =
      JSON.parse(localStorage.getItem("bookings")) || [];

    localStorage.setItem(
      "bookings",
      JSON.stringify([...existing, booking])
    );

    alert("Booked Successfully");
  };

  return (
    <div className="medical-card">
      <h3>{hospital["Hospital Name"]}</h3>
      <p>{hospital["City"]}</p>

      <button
        onClick={() => setShowBooking(true)}
      >
        Book FREE Center Visit
      </button>

      {showBooking && (
        <div className="booking-section">
          <p>Today</p>

          <p onClick={() => handleBooking("Morning")}>
            Morning
          </p>

          <p onClick={() => handleBooking("Afternoon")}>
            Afternoon
          </p>

          <p onClick={() => handleBooking("Evening")}>
            Evening
          </p>
        </div>
      )}
    </div>
  );
};

export default MedicalCard;
