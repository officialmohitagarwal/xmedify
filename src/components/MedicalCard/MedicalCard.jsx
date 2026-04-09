import { useState } from "react";
import "./MedicalCard.css";
const MedicalCard = ({ hospital }) => {
  const [showBooking, setShowBooking] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const handleConfirm = () => {
    console.log("DATE:", selectedDate);
    console.log("TIME:", selectedTime);

    if (!selectedDate || !selectedTime) {
      alert("Please select date and time");
      return;
    }

    const newBooking = {
      ...hospital,
      bookingDate: selectedDate,
      bookingTime: selectedTime,
    };

    const existing =
      JSON.parse(localStorage.getItem("bookings")) || [];

    localStorage.setItem(
      "bookings",
      JSON.stringify([...existing, newBooking])
    );

    alert("Booking Confirmed!");
    setShowBooking(false);
  };

  return (
    <div className="medical-card">

    <div className="medical-info">
      <h3>{hospital["Hospital Name"]}</h3>
      <p>{hospital.City}, {hospital.State}</p>
    </div>

    <button
      type="button"
      className="book-btn"
      onClick={() => setShowBooking((prev) => !prev)}
    >
      Book FREE Center Visit
    </button>

    {showBooking && (
      <div className="booking-section">

        <div className="date-section">
          <button
            className={selectedDate === "Today" ? "active" : ""}
            onClick={() => setSelectedDate("Today")}
          >
            Today
          </button>
        </div>

        <div className="time-section">
          {["Morning", "Afternoon", "Evening"].map((time) => (
            <button
              key={time}
              className={selectedTime === time ? "active" : ""}
              onClick={() => setSelectedTime(time)}
            >
              {time}
            </button>
          ))}
        </div>

        <button className="confirm-btn" onClick={handleConfirm}>
          Confirm Booking
        </button>

      </div>
    )}
  </div>
  );
};

export default MedicalCard;