import React, { useState } from 'react';
import './specific_destinations.css';
import { usePlan } from '../../context/PlanContext';

const Dubai = () => {
  const { addPlan } = usePlan();

  
  const locations = [
    { id: 1, name: 'Burj Khalifa (124th & 125th Floor Access)', price: 4500, time: '2-3 hours', bestTime: 'Evening (Sunset View)', type: 'Sightseeing' },
    { id: 2, name: 'Desert Safari with BBQ Dinner', price: 5500, time: '5-6 hours', bestTime: 'Late Afternoon', type: 'Adventure' },
    { id: 3, name: 'Dubai Mall & Aquarium', price: 3500, time: '4-5 hours', bestTime: 'Afternoon to Evening', type: 'Shopping & Entertainment' },
    { id: 4, name: 'Palm Jumeirah & Atlantis Aquaventure', price: 6500, time: '5-6 hours', bestTime: 'Morning to Afternoon', type: 'Water Park & Adventure' },
    { id: 5, name: 'Dubai Marina Cruise (Dinner Included)', price: 4000, time: '3-4 hours', bestTime: 'Evening', type: 'Luxury Dining' },
    { id: 6, name: 'Dubai Frame', price: 2000, time: '2 hours', bestTime: 'Morning or Sunset', type: 'Sightseeing' },
    { id: 7, name: 'Ski Dubai (Mall of Emirates)', price: 6000, time: '3-4 hours', bestTime: 'Anytime (Indoor)', type: 'Adventure' },
    { id: 8, name: 'Dubai Miracle Garden', price: 2000, time: '2-3 hours', bestTime: 'Morning', type: 'Nature & Photography' },
    { id: 9, name: 'Global Village', price: 3500, time: '4-5 hours', bestTime: 'Evening', type: 'Cultural Experience' },
    { id: 10, name: 'Dubai Opera Show', price: 10000, time: '3 hours', bestTime: 'Evening (Show Timings)', type: 'Entertainment' },
    { id: 11, name: 'Jumeirah Beach', price: 1000, time: '2-3 hours', bestTime: 'Morning to Afternoon', type: 'Beach & Relaxation' },
  ];

  const [selectedIds, setSelectedIds] = useState([]);

  const toggleSelect = (id) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const totalPrice = selectedIds
    .map(id => locations.find(loc => loc.id === id).price)
    .reduce((sum, p) => sum + p, 0);

  const handleAddPlan = () => {
    const chosen = locations.filter(loc => selectedIds.includes(loc.id));
    addPlan({
      title: 'Dubai Tour',
      desc: `Dubai tour including: ${chosen.map(c => c.name).join(', ')}`,
      img: 'http://4.bp.blogspot.com/-85AYfyeeVcA/VT89_7Tq-fI/AAAAAAAAIx8/4d6tJ6D_71c/s1600/dubai-lovely-desert-hd-look.jpg',
      price: totalPrice,
    });
    alert('Plan added successfully!');
  };

  const itinerary = [
    "Day 1: Arrival at Dubai International Airport, private transfer to hotel, welcome drink & check-in. Evening: Leisure walk at Dubai Marina, Dhow Cruise dinner with live entertainment, views of illuminated skyline, return to hotel for overnight stay.",
    "Day 2: Morning: Breakfast at hotel. Visit Burj Khalifa observation decks (124th & 125th floors) for panoramic city views. Afternoon: Explore Dubai Mall, lunch overlooking Dubai Fountain, visit Dubai Aquarium & Underwater Zoo. Evening: Watch Dubai Fountain show, optional shopping or VR Park visit. Return to hotel.",
    "Day 3: Morning: Relaxing breakfast and leisure time. Afternoon: Pick-up for Desert Safari adventure. Dune bashing in 4x4 vehicle, sandboarding, camel rides, and sunset photography in golden dunes. Evening: Traditional BBQ buffet dinner with live belly dance & Tanoura show under starlit sky. Return to hotel late night.",
    "Day 4: Morning: Breakfast at hotel. Head to Palm Jumeirah – photo stop at The Pointe with Atlantis views. Visit Atlantis Aquaventure Waterpark for thrilling slides and private beach access. Afternoon: Explore luxurious Palm Jumeirah Boardwalk, optional monorail ride. Evening: Dinner at a seaside restaurant before returning to hotel.",
    "Day 5: Morning: Breakfast and hotel check-out. Visit Dubai Creek for a short Abra boat ride and explore traditional souks (Gold Souk & Spice Souk) for last-minute shopping. Afternoon: Lunch at a local Emirati restaurant. Private transfer to Dubai International Airport for departure flight."
  ];

  return (
    <>
      <div className="dubai-banner">
        <h1 className="banner-title">EXPLORE DUBAI</h1>
        <p className="banner-subtitle">Experience the magic of Dubai with our plans!</p>
      </div>
      
      <div className="dubai-page">
        {/* YouTube Video */}
        <div className="video-container">
          <iframe
            width="100%"
            height="400"
            src="https://www.youtube.com/embed/VE75g0frvr4?si=S_vFQ-CJsrsY7qoX"
            title="Dubai Travel Guide"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <h1>Discover Dubai</h1>
        <p className="description">
          Dubai is a dazzling mix of ultramodern architecture, luxury shopping, and vibrant nightlife. From soaring skyscrapers like Burj Khalifa to golden dunes on a desert safari, there’s something for every traveler here.
        </p>
        <hr/>

        <section className="itinerary-section">
          <h2>Tour Itinerary</h2>
          <ol>
            {itinerary.map((line, idx) => (
              <li key={idx}>{line}</li>
            ))}
          </ol>
          <p className='description'> *Applicable for regular plans only.</p>
        </section>
        <hr/>

        {/*  Locations Table with Selection */}
        <section className="locations-table-section">
          <h2>Choose Locations to Visit</h2>
          <table className="table">
            <thead>
              <tr>
                <th>Select</th>
                <th>Location</th>
                <th>Approx. Cost (₹)</th>
                <th>Time Required</th>
                <th>Best Time to Visit</th>
                <th>Activity Type</th>
              </tr>
            </thead>
            <tbody>
              {locations.map(loc => (
                <tr key={loc.id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(loc.id)}
                      onChange={() => toggleSelect(loc.id)}
                    />
                  </td>
                  <td>{loc.name}</td>
                  <td>{loc.price}</td>
                  <td>{loc.time}</td>
                  <td>{loc.bestTime}</td>
                  <td>{loc.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Pricing Section */}
        <section className="pricing-section">
          <h2>Total Price: ₹{totalPrice}</h2>
          <button
            className="add-plan-btn"
            disabled={selectedIds.length === 0}
            onClick={handleAddPlan}
          >
            Add Plan
          </button>
        </section>
      </div>
    </>
  );
};

export default Dubai;
