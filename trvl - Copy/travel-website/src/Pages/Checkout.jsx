import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./checkout.css";

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedPlan = location.state?.plan;

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    startDate: "",
    endDate: "",
    visaDate: "",
    travelers: 1,
    insurance: false,
    specialRequests: "",
    paymentMethod: "upi",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    if (token && userData) {
      setIsAuthenticated(true);
      const user = JSON.parse(userData);
      setFormData((prev) => ({
        ...prev,
        fullName: user.fullName || "",
        email: user.email || "",
      }));
    } else {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  useEffect(() => {
    if (!selectedPlan && isAuthenticated) {
      navigate("/plan");
    }
  }, [selectedPlan, isAuthenticated, navigate]);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const validateForm = () => {
    let newErrors = {};
    if (!formData.fullName) newErrors.fullName = "Full Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.phone) newErrors.phone = "Phone number is required";
    if (!formData.startDate) newErrors.startDate = "Start date is required";
    if (!formData.endDate) newErrors.endDate = "End date is required";
    if (selectedPlan?.visaRequired && !formData.visaDate)
      newErrors.visaDate = "Visa appointment date is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const basePrice = selectedPlan?.price || 0;
    const travelerPrice = basePrice * formData.travelers;
    const insurancePrice = formData.insurance ? 1200 : 0;
    const totalPrice = travelerPrice + insurancePrice;

    
    navigate("/payment", {
      state: {
        plan: selectedPlan,
        totalPrice,
        formData,
      },
    });
  };

  if (!isAuthenticated) {
    return null;
  }

  const basePrice = selectedPlan?.price || 0;
  const travelerPrice = basePrice * formData.travelers;
  const insurancePrice = formData.insurance ? 1200 : 0;
  const totalPrice = travelerPrice + insurancePrice;

  return (
    <div className="checkout-page">
      <div className="progress-bar">
        <span className="step active">Booking Details</span>
        <span className="step">Payment Gateway</span>
        <span className="step">Booking Confirmation</span>
      </div>

      <div className="checkout-main-card">
        <div className="checkout-form-section">
          <h2 className="checkout-title">Checkout</h2>

          {selectedPlan && (
            <div className="selected-plan">
              {selectedPlan.img && (
                <img src={selectedPlan.img} alt={selectedPlan.title} />
              )}
              <div>
                <h3>{selectedPlan.title}</h3>
                <p>{selectedPlan.desc}</p>
                <h4>Base Price: ₹{selectedPlan.price}/- per person</h4>
              </div>
            </div>
          )}

          <form className="checkout-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name:</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
              />
              {errors.fullName && <span className="error">{errors.fullName}</span>}
            </div>

            <div className="form-group">
              <label>Email Address:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <span className="error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label>Phone Number:</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
              {errors.phone && <span className="error">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label>Number of Travelers:</label>
              <input
                type="number"
                name="travelers"
                min="1"
                value={formData.travelers}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Available Start Date:</label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
              />
              {errors.startDate && <span className="error">{errors.startDate}</span>}
            </div>

            <div className="form-group">
              <label>Available End Date:</label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
              />
              {errors.endDate && <span className="error">{errors.endDate}</span>}
            </div>

            {selectedPlan?.visaRequired && (
              <div className="form-group">
                <label>Visa Appointment Date:</label>
                <input
                  type="date"
                  name="visaDate"
                  value={formData.visaDate}
                  onChange={handleChange}
                />
                {errors.visaDate && <span className="error">{errors.visaDate}</span>}
              </div>
            )}

            <div className="form-group checkbox">
              <label>
                <input
                  type="checkbox"
                  name="insurance"
                  checked={formData.insurance}
                  onChange={handleChange}
                />{" "}
                Add Travel Insurance (+₹1200)
              </label>
            </div>

            <div className="form-group">
              <label>Special Requests:</label>
              <textarea
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                placeholder="Any specific requirements? (Optional)"
              />
            </div>

            <div className="form-group">
              <label>Payment Method:</label>
              <select
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleChange}
              >
                <option value="upi">UPI</option>
                <option value="card">Credit/Debit Card</option>
                <option value="netbanking">Net Banking</option>
                <option value="wallet">Wallet (Google Pay / PayPal)</option>
              </select>
            </div>

            <button type="submit" className="confirm-btn">
              Proceed to Payment
            </button>
          </form>

          <div className="support-section">
            <p>📞 Need help with your booking?</p>
            <p>Call us: <strong>+91-98765-43210</strong></p>
          </div>
        </div>

        <div className="checkout-summary">
          <h3>Trip Summary</h3>
          <p>Destination: <strong>{selectedPlan?.title}</strong></p>
          <p>Travelers: {formData.travelers}</p>
          <p>Base Price: ₹{basePrice} x {formData.travelers}</p>
          {formData.insurance && <p>Insurance: ₹1200</p>}
          <hr />
          <h4>Total: ₹{totalPrice}</h4>
          <small>Includes all taxes and fees</small>
          <div className="cancellation-policy">
            <p>🔹 Free cancellation up to 5 days before start date.</p>
            <p>🔹 50% refund if canceled within 48 hours.</p>
          </div>
        </div>
      </div>
      <br />
    </div>
  );
};

export default Checkout;
