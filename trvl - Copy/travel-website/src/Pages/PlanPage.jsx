import React, { useEffect, useState } from "react";
import { usePlan } from "../context/PlanContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./planpage.css";

const PlanPage = () => {
  const { plans, removePlan } = usePlan();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [activeReceipt, setActiveReceipt] = useState(null);

  const handleCheckout = (item) => {
    navigate("/checkout", { state: { plan: item } });
  };

  const openReceipt = (booking) => {
    setActiveReceipt(booking);
  };

  const closeReceipt = () => {
    setActiveReceipt(null);
  };

  
  const handleDownloadReceipt = () => {
    console.log("not added");
  };

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await axios.get("http://localhost:3001/api/bookings");
        setBookings(response.data);
      } catch (error) {
        console.error("Error fetching bookings:", error);
      }
    };

    fetchBookings();
  }, []);

  return (
    <div className="plan-page">
      <h2 className="plan-title">Your Travel Plan</h2>

      {plans.length === 0 ? (
        <p className="empty-msg">No plans added yet.</p>
      ) : (
        <div className="plan-grid">
          {plans.map((item, index) => (
            <div key={index} className="plan-card">
              {item.img && <img src={item.img} alt={item.title} />}
              <div className="plan-info">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <h3>₹{item.price}/-</h3>
                <div className="plan-buttons">
                  <button
                    className="remove-btn"
                    onClick={() => removePlan(index)}
                  >
                    Remove
                  </button>
                  <button
                    className="checkout-btn"
                    onClick={() => handleCheckout(item)}
                  >
                    Checkout
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <h2 className="plan-title">Your Bookings</h2>

      {bookings.length === 0 ? (
        <p className="empty-msg">No bookings found.</p>
      ) : (
        <div className="plan-grid">
          {bookings.map((booking) => (
            <div key={booking._id} className="plan-card">
              <div className="plan-info">
                <h3>{booking.tripTitle}</h3>
                <p>{booking.tripDescription}</p>
                <h3>₹{booking.totalPrice}/-</h3>
                <div className="plan-buttons">
                  <button
                    className="checkout-btn"
                    onClick={() => openReceipt(booking)}
                  >
                    View Receipt
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Receipt Modal */}
      {activeReceipt && (
        <div className="modal-overlay" onClick={closeReceipt}>
          <div className="receipt-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Booking Receipt</h2>
            <div className="receipt-details">
              <p><strong>Name:</strong> {activeReceipt.fullName}</p>
              <p><strong>Email:</strong> {activeReceipt.email}</p>
              <p><strong>Phone:</strong> {activeReceipt.phone}</p>
              <p><strong>Travelers:</strong> {activeReceipt.travelers}</p>
              <p><strong>Travel Dates:</strong> {activeReceipt.startDate} to {activeReceipt.endDate}</p>
              <p><strong>Visa Date:</strong> {activeReceipt.visaDate}</p>
              <p><strong>Insurance:</strong> {activeReceipt.insurance ? "Included" : "Not Included"}</p>
              <p><strong>Special Requests:</strong> {activeReceipt.specialRequests || "None"}</p>
              <p><strong>Payment Method:</strong> {activeReceipt.paymentMethod}</p>
              <p><strong>Total Price:</strong> ₹{activeReceipt.totalPrice}/-</p>
              <p className="receipt-id"><strong>Booking ID:</strong> {activeReceipt._id}</p>
            </div>
            <button className="download-receipt" onClick={handleDownloadReceipt}>
              Download Receipt
            </button>
            <button className="close-modal" onClick={closeReceipt}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlanPage;
