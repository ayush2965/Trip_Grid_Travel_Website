import React, { useState } from 'react';
import "./specific_destinations.css";
import { usePlan } from '../../context/PlanContext';

const Bali = () => {
  const { addPlan } = usePlan();

  
  const locations = [
    { id: 1, name: 'Tanah Lot Temple (Sunset View)', price: 3000, time: '2-3 hours', bestTime: 'Evening (Sunset)', type: 'Cultural & Sightseeing' },
    { id: 2, name: 'Tegenungan Waterfall', price: 2500, time: '2 hours', bestTime: 'Morning', type: 'Nature & Adventure' },
    { id: 3, name: 'Tegalalang Rice Terraces', price: 2000, time: '1-2 hours', bestTime: 'Morning or Afternoon', type: 'Nature Walk' },
    { id: 4, name: 'Ubud Monkey Forest', price: 2500, time: '2-3 hours', bestTime: 'Morning to Afternoon', type: 'Wildlife & Exploration' },
    { id: 5, name: 'Nusa Dua Water Sports (Parasailing, Jet Ski)', price: 5000, time: '4-5 hours', bestTime: 'Morning', type: 'Adventure & Water Sports' },
    { id: 6, name: 'Garuda Wisnu Kencana Cultural Park', price: 3000, time: '3 hours', bestTime: 'Afternoon', type: 'Cultural Experience' },
    { id: 7, name: 'Uluwatu Temple & Kecak Fire Dance', price: 4000, time: '3-4 hours', bestTime: 'Evening', type: 'Cultural & Performance' },
    { id: 8, name: 'Bali Swing & Coffee Plantation Experience', price: 3500, time: '3 hours', bestTime: 'Morning to Afternoon', type: 'Adventure & Nature' },
    { id: 9, name: 'Seminyak Shopping & Nightlife', price: 3000, time: '4-5 hours', bestTime: 'Evening', type: 'Shopping & Entertainment' },
    { id: 10, name: 'Jimbaran Bay Seafood Dinner', price: 4500, time: '2 hours', bestTime: 'Evening (Sunset)', type: 'Dining Experience' },
    { id: 11, name: 'Snorkeling at Nusa Penida', price: 6000, time: '6-7 hours', bestTime: 'Morning', type: 'Water Adventure' },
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
      title: 'Bali Tour',
      desc: `Bali tour including: ${chosen.map(c => c.name).join(', ')}`,
      img: 'https://wallpapers.com/images/hd/bali-2000-x-1429-background-nyhjixuwylr14p9q.jpg',
      price: totalPrice,
    });
    alert('Plan added successfully!');
  };

  const itinerary = [
    "Day 1: Arrival at Ngurah Rai International Airport, private transfer to resort, welcome drink & check-in. Evening: Sunset at Tanah Lot Temple followed by traditional Balinese dinner near the beach. Overnight stay.",
    "Day 2: Morning: Breakfast at resort. Full-day Ubud tour — visit Tegenungan Waterfall, Tegalalang Rice Terraces, and Ubud Art Market. Afternoon: Lunch at jungle-view café, Monkey Forest visit, optional Balinese massage. Evening: Return to resort, leisure time, and dinner.",
    "Day 3: Morning: Breakfast. Depart for Nusa Dua beach activities – parasailing, banana boat ride, or jet skiing. Afternoon: Lunch at beachside shack. Visit Garuda Wisnu Kencana Cultural Park and Uluwatu Temple. Evening: Witness the Kecak Fire Dance performance during sunset. Dinner at Jimbaran Bay. Return to hotel.",
    "Day 4: Morning: Leisure breakfast. Visit Bali Swing & coffee plantation experience. Afternoon: Optional spa session or shopping at Seminyak boutiques. Evening: Explore Seminyak nightlife or enjoy beachside dinner. Overnight stay.",
    "Day 5: Morning: Breakfast & check-out. Visit a traditional Balinese home compound, quick stop at souvenir shop for last-minute shopping. Afternoon: Lunch at a local Indonesian restaurant. Private transfer to airport for departure."
  ];

  return (
    <>
      <div className="bali-banner">
        <h1 className="banner-title">EXPLORE BALI</h1>
        <p className="banner-subtitle">Tropical paradise meets soul-soothing peace — explore Bali with us!</p>
      </div>

      <div className="dubai-page">
        {/* YouTube Video */}
        <div className="video-container">
          <iframe
            width="100%"
            height="400"
            src="https://www.youtube.com/embed/BFS9n4B_2xA"
            title="Bali Travel Guide"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <h1>Discover Bali</h1>
        <p className="description">
          Bali is an enchanting island paradise known for its lush landscapes, serene temples, vibrant culture, and stunning beaches. From spiritual experiences in Ubud to thrilling water sports in Nusa Dua, Bali offers the perfect balance of adventure and tranquility.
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

        {/* Locations Table */}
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

export default Bali;
