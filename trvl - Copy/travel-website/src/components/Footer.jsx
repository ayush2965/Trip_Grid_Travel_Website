import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      {/* Left Part */}
      <div className="footer-left">
        <div className="footer-column">
          <h3>About Us</h3>
          <p>How it works</p>
          <p>Testimonials</p>
          <p>Careers</p>
        </div>
        <div className="footer-column">
          <h3>Contact Us</h3>
          <p>Support</p>
          <p>Sponsorships</p>
        </div>
      </div>

     
      <div className="footer-right">
        <div className="footer-column">
          <h3>Videos</h3>
          <p>Submit Video</p>
          <p>Ambassadors</p>
        </div>
        <div className="footer-column">
          <h3>Social Media</h3>
          <p>Instagram</p>
          <p>Facebook</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
