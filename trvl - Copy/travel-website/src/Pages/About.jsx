import React from "react";
import "./AboutUs.css";

const AboutUs = () => {
  return (
    <div className="about-container">
      {/* Banner Section */}
      <div className="about-banner">
        <h1 className="banner-title">About Us</h1>
        <p className="banner-subtitle">Connecting you to unforgettable journeys!</p>
      </div>

      {/* Who We Are */}
      <section className="who-we-are">
        <div className="who-content">
          <div className="who-image">
            <img
              src="https://w0.peakpx.com/wallpaper/636/414/HD-wallpaper-travel-agency.jpg"
              alt="Airplane wing"
            />
          </div>
          <div className="who-text">
            <h2>Who We Are</h2>
            <p>
              We are a team of travel enthusiasts dedicated to making your trips
              stress-free, affordable, and packed with amazing memories. Our
              mission is to help you discover the beauty of the world with
              curated travel plans designed just for you. With years of
              experience and a passion for exploring, we bring you the best
              destinations, travel tips, and unforgettable journeys tailored to
              your preferences.
            </p>
          </div>
        </div>
      </section>

      {/* Mission, Values, Vision */}
      <section className="mission-section">
        <div className="mission-card">
          <i className="fas fa-globe"></i>
          <h3>Our Mission</h3>
          <p>Our mission is to help travelers explore the world effortlessly with tailored plans, stress-free journeys, and unforgettable memories</p>
        </div>
        <div className="mission-card">
          <i className="fas fa-handshake"></i>
          <h3>Our Values</h3>
          <p>We value trust, transparency, and exceptional service, delivering dependable guidance and personalized support for every traveler’s perfect experience</p>
        </div>
        <div className="mission-card">
          <i className="fas fa-rocket"></i>
          <h3>Our Vision</h3>
          <p>Our vision is to become the leading one-stop travel platform, inspiring explorers worldwide with seamless, reliable, and enriching adventures.</p>
        </div>
      </section>

      {/* Meet Our Team */}
      <section className="team-section">
        <h2>Meet Our Team</h2>
        <br/>
        <div className="team-members">
          <div className="team-card">
            <img
              src="https://thumbs.dreamstime.com/b/default-avatar-profile-vector-user-profile-default-avatar-profile-vector-user-profile-profile-179376714.jpg"
              alt="Emma Johnson"
            />
            <h4>Emma Johnson</h4>
            <p>Travel Planner</p>
          </div>
          <div className="team-card">
            <img
              src="https://thumbs.dreamstime.com/b/default-avatar-profile-vector-user-profile-default-avatar-profile-vector-user-profile-profile-179376714.jpg"
              alt="Michael Smith"
            />
            <h4>Michael Smith</h4>
            <p>Destination Expert</p>
          </div>
          <div className="team-card">
            <img
              src="https://thumbs.dreamstime.com/b/default-avatar-profile-vector-user-profile-default-avatar-profile-vector-user-profile-profile-179376714.jpg"
              alt="Sangeetha R"
            />
            <h4>Sangeetha R</h4>
            <p>Marketing Specialist</p>
          </div>
          <div className="team-card">
            <img
              src="https://thumbs.dreamstime.com/b/default-avatar-profile-vector-user-profile-default-avatar-profile-vector-user-profile-profile-179376714.jpg"
              alt="David Brown"
            />
            <h4>David Brown</h4>
            <p>Customer Support</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-us">
        <h2>Why Choose Us</h2>
        <br/>
        <div className="why-icons">
          <div className="icon-card">
            <i className="fas fa-check-circle"></i>
            <p>Expert Travel Guidance</p>
          </div>
          <div className="icon-card">
            <i className="fas fa-headset"></i>
            <p>24/7 Support</p>
          </div>
          <div className="icon-card">
            <i className="fas fa-wallet"></i>
            <p>Affordable Plans</p>
          </div>
          <div className="icon-card">
            <i className="fas fa-plane"></i>
            <p>Seamless Bookings</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
