import "./Hero.css";

function Hero() {
  return (
    <div className="hero-container">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="hero-video"
      >
        <source src="/video-1 (1).mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay */}
      <div className="hero-overlay"></div>

      {/* Content on Top */}
      <div className="hero-content">
        <h1 className="hero-title">ADVENTURE AWAITS</h1>
        <p className="hero-subtitle">What are you waiting for ?</p>

        <div className="hero-buttons">
          <button className="hero-button hero-button-primary">
            Get Started
          </button>
          <button className="hero-button hero-button-secondary">
            Watch Trailer
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
