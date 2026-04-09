import { useEffect, useState } from "react";
import "./MyBookings.css";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(stored);
  }, []);

  return (
    <section className="section">
      <div className="container">
        <h1 className="bookings-title">My Bookings</h1>

        {bookings.length === 0 ? (
          <p>No bookings yet.</p>
        ) : (
          <div className="bookings-grid">
            {bookings.map((booking, index) => (
              <div key={index} className="booking-card">

                <div className="booking-left">
                  <h3>{booking["Hospital Name"]}</h3>
                  <p>{booking.City}, {booking.State}</p>
                </div>

                <div className="booking-right">
                  <p className="booking-date">{booking.bookingDate}</p>
                  <p className="booking-time">{booking.bookingTime}</p>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default MyBookings;