import React, { useState } from 'react';
import "./specific_destinations.css";
import { usePlan } from '../../context/PlanContext';

const Santorini = () => {
  const { addPlan } = usePlan();

  const locations = [
    { id: 1, name: "Caldera Sunset Dinner", price: 5000, time: "2 hours", bestTime: "Evening", type: "Dining Experience" },
    { id: 2, name: "Catamaran Cruise & BBQ", price: 9000, time: "5 hours", bestTime: "Afternoon to Sunset", type: "Cruise/Adventure" },
    { id: 3, name: "Akrotiri Archaeological Site Tour", price: 3500, time: "2 hours", bestTime: "Morning", type: "Historical Tour" },
    { id: 4, name: "Wine Tasting Tour", price: 4500, time: "3 hours", bestTime: "Afternoon", type: "Food & Wine" },
    { id: 5, name: "Pyrgos Village Walk", price: 2500, time: "1-2 hours", bestTime: "Morning or Evening", type: "Sightseeing/Walking Tour" },
    { id: 6, name: "Oia Sunset Photography Tour", price: 4000, time: "2 hours", bestTime: "Evening", type: "Photography/Sightseeing" },
    { id: 7, name: "Perissa Black Sand Beach Relaxation", price: 3000, time: "3 hours", bestTime: "Morning to Afternoon", type: "Beach Experience" },
    { id: 8, name: "Volcano & Hot Springs Boat Trip", price: 7000, time: "4 hours", bestTime: "Morning", type: "Adventure/Nature" },
    { id: 9, name: "Cooking Class: Traditional Greek Cuisine", price: 5500, time: "3 hours", bestTime: "Afternoon", type: "Culinary Experience" },
    { id: 10, name: "Santorini Helicopter Ride", price: 15000, time: "30 minutes", bestTime: "Morning or Evening", type: "Luxury Experience" },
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
      title: 'Santorini Tour',
      desc: `Santorini tour including: ${chosen.map(c => c.name).join(', ')}`,
      img: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791',
      price: totalPrice,
    });
    alert("Plan added successfully!");
  };

  const itinerary = [
    "Day 1: Arrival at Santorini Airport. Transfer to cliffside hotel in Fira. Evening: Leisure walk through Fira’s alleys and dinner overlooking the caldera.",
    "Day 2: Morning: Visit the ancient ruins of Akrotiri. Afternoon: Explore Red Beach and relax on the unique volcanic sand. Evening: Sunset dinner in Oia.",
    "Day 3: Full-day Catamaran Cruise around the island – swim in hot springs, snorkel, and enjoy onboard BBQ with local wine.",
    "Day 4: Morning: Visit Pyrgos village and Profitis Ilias Monastery for panoramic island views. Afternoon wine-tasting tour at local vineyards. Evening: Romantic dinner at Ammoudi Bay.",
    "Day 5: Breakfast at hotel, last-minute shopping in Fira, and airport transfer for departure."
  ];

  return (
    <>
      <div className="santorini-banner">
        <h1 className="banner-title">EXPLORE SANTORINI</h1>
        <p className="banner-subtitle">Fall in love with the sunsets of Santorini with our curated travel plans!</p>
      </div>
      <div className="dubai-page">
        <div className="video-container">
          <iframe
            width="100%"
            height="400"
            src="https://www.youtube.com/embed/4zAEDLwl9HI?list=RD4zAEDLwl9HI"
            title="Santorini Travel Guide"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        <h1>Discover Santorini</h1>
        <p className="description">
          Santorini, the gem of the Aegean Sea, enchants travelers with its white-washed buildings, blue-domed churches, and breathtaking sunsets over the caldera. Whether you're strolling through cliffside villages or enjoying fresh seafood by the shore, every moment here is a postcard-perfect memory.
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

export default Santorini;
