import React, { useState } from 'react';
import "./specific_destinations.css";
import { usePlan } from '../../context/PlanContext';

const Maldives = () => {
  const { addPlan } = usePlan();

  
  const locations = [
    { id: 1, name: 'Snorkeling in Coral Reefs', price: 5000, time: '2-3 hours', bestTime: 'Morning', type: 'Adventure/Water Activity' },
    { id: 2, name: 'Sunset Dolphin Cruise', price: 7000, time: '2 hours', bestTime: 'Evening', type: 'Leisure/Cruise' },
    { id: 3, name: 'Overwater Villa Experience', price: 25000, time: '1 night stay', bestTime: 'Anytime', type: 'Luxury Stay' },
    { id: 4, name: 'Island Hopping Tour', price: 9000, time: '5-6 hours', bestTime: 'Morning to Afternoon', type: 'Adventure/Exploration' },
    { id: 5, name: 'Underwater Dining Experience', price: 12000, time: '2 hours', bestTime: 'Lunch or Dinner', type: 'Luxury Dining' },
    { id: 6, name: 'Scuba Diving at Banana Reef', price: 8500, time: '3-4 hours', bestTime: 'Morning', type: 'Adventure/Water Activity' },
    { id: 7, name: 'Private Sandbank Picnic', price: 10000, time: '4 hours', bestTime: 'Morning or Sunset', type: 'Romantic/Private Experience' },
    { id: 8, name: 'Traditional Maldivian Fishing Trip', price: 6500, time: '3 hours', bestTime: 'Evening', type: 'Local Experience/Adventure' },
    { id: 9, name: 'Spa & Wellness Retreat', price: 8000, time: '2 hours', bestTime: 'Morning or Afternoon', type: 'Relaxation/Spa' },
    { id: 10, name: 'Seaplane Scenic Flight', price: 15000, time: '45 minutes', bestTime: 'Morning for clear skies', type: 'Sightseeing/Adventure' },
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
      title: 'Maldives Tour',
      desc: `Maldives tour including: ${chosen.map(c => c.name).join(', ')}`,
      img: 'https://tse1.mm.bing.net/th/id/OIP.XYni5OITWoIJr73w8AhSYQHaEo?pid=Api&P=0&h=180',
      price: totalPrice,
    });
    alert('Plan added successfully!');
  };

  const itinerary = [
    "Day 1: Arrival at Velana International Airport. Speedboat transfer to resort. Welcome drinks and beachside relaxation.",
    "Day 2: Morning snorkeling at vibrant coral reefs. Afternoon at the spa. Evening: Sunset cruise with champagne and dolphins.",
    "Day 3: Overwater villa breakfast. Island hopping tour to visit local villages. Traditional Maldivian lunch.",
    "Day 4: Underwater restaurant lunch experience. Leisure at private infinity pool. Optional scuba diving or kayaking.",
    "Day 5: Morning yoga on the deck. Photo session and farewell drinks. Checkout and transfer to airport.",
  ];

  return (
    <>
      <div className="maldives-banner">
        <h1 className="banner-title">EXPLORE MALDIVES</h1>
        <p className="banner-subtitle">Dive into the wonders of the Maldives with our curated plans!</p>
      </div>

      <div className="dubai-page">
        <div className="video-container">
          <iframe
            width="100%"
            height="400"
            src="https://www.youtube.com/embed/W4YfDg-dKzk"
            title="Maldives Travel Guide"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <h1>Discover Maldives</h1>
        <p className="description">
          The Maldives is a tropical paradise in the Indian Ocean, known for its white-sand beaches, crystal-clear waters, and luxurious overwater villas. A dream destination for relaxation, romance, and marine adventures, the Maldives promises unforgettable moments in one of the most serene settings on Earth.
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

        {/*  Locations Table */}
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

export default Maldives;
