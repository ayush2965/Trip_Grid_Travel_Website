import React from 'react';
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import Destinations from '../components/Destinations.jsx';
import Footer from '../components/Footer.jsx';

const HomePage = () => {
  return (
    <div className="font-sans">
      <Hero />
      <section id="services-section">
      <Destinations />
      </section>
     
    </div>
  );
};

export default HomePage;
