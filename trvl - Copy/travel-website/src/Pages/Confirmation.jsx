import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Confirmation.css";

const ConfirmationPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { plan, totalPrice, formData } = location.state || {};

  const [bookingId, setBookingId] = useState("");

  useEffect(() => {
    if (!plan || !formData) {
      navigate("/plan");
      return;
    }

   
    const saveBooking = async () => {
      try {
        const response = await axios.post("http://localhost:3001/api/bookings", {
          tripTitle: plan.title,
          tripDescription: plan.desc,
          destinations: plan.destinations || [],
          totalPrice,
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          startDate: formData.startDate,
          endDate: formData.endDate,
          visaDate: formData.visaDate || null,
          travelers: formData.travelers,
          insurance: formData.insurance,
          specialRequests: formData.specialRequests,
          paymentMethod: formData.paymentMethod,
        });

        if (response.data.bookingId) {
          setBookingId(response.data.bookingId);
        }
      } catch (error) {
        console.error("Error saving booking:", error);
      }
    };

    saveBooking();
  }, [plan, formData, navigate, totalPrice]);

  const handleDownloadReceipt = () => {
    window.print(); //download as PDF
  };

  return (
    <div className="confirmation-container">
      {/* Progress Bar */}
      <div className="progress-bar">
        <span className="step completed">Booking Details</span>
        <span className="step completed">Payment Gateway</span>
        <span className="step active">Booking Confirmation</span>
      </div>

      <div className="confirmation-box">
        <h2 className="confirmation-title">Your Trip Booking has been successfully Confirmed!</h2>
        <p className="confirmation-msg">
          Thank you, <strong>{formData.fullName}</strong>! Your trip booking has
          been successfully completed.
        </p>

        {/*  Receipt Section */}
        <div className="receipt">
          <div className="receipt-header">
            <h2>TripGrid</h2>
            <p>Official Booking Receipt</p>
          </div>
          <div className="receipt-info">
            <div>
              <p><strong>Booking ID:</strong> {bookingId || "Generating..."}</p>
              <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
            </div>
            <div>
              <p><strong>Customer:</strong> {formData.fullName}</p>
              <p><strong>Email:</strong> {formData.email}</p>
              <p><strong>Phone:</strong> {formData.phone}</p>
            </div>
          </div>
          <hr />

          <table className="receipt-table">
            <thead>
              <tr>
                <th>Trip</th>
                <th>Travelers</th>
                <th>Dates</th>
                <th>Insurance</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{plan.title}</td>
                <td>{formData.travelers}</td>
                <td>{formData.startDate} - {formData.endDate}</td>
                <td>{formData.insurance ? "Yes" : "No"}</td>
                <td>₹{totalPrice}</td>
              </tr>
            </tbody>
          </table>

          {/*  Destinations Section */}
          {plan.destinations && plan.destinations.length > 0 && (
            <div className="destinations-section">
              <h4>Included Destinations:</h4>
              <ul>
                {plan.destinations.map((destination, index) => (
                  <li key={index}>
                    {typeof destination === "string"
                      ? destination
                      : destination.name || "Unnamed Destination"}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {formData.visaDate && (
            <p className="extra-info"><strong>Visa Appointment:</strong> {formData.visaDate}</p>
          )}
          <p className="extra-info"><strong>Payment Method:</strong> {formData.paymentMethod}</p>

          <div className="receipt-footer">
            <p>✔ Payment received successfully.</p>
            <p>Thank you for booking with TripGrid!</p>
          </div>
        </div>

        <button className="download-btn" onClick={handleDownloadReceipt}>
          Download Receipt
        </button>
        <br />
        <button className="back-home-btn" onClick={() => navigate("/plan")}>
          Back to Plans
        </button>
      </div>
    </div>
  );
};

export default ConfirmationPage;
