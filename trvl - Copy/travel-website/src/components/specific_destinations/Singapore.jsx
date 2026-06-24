import React, { useState } from 'react';
import "./specific_destinations.css";
import { usePlan } from '../../context/PlanContext';

const Singapore = () => {
  const { addPlan } = usePlan();

  const locations = [
    { id: 1, name: "Gardens by the Bay Entry", price: 150, time: "2-3 hours", bestTime: "Morning or Evening", type: "Nature & Architecture" },
    { id: 2, name: "Sentosa Island Day Pass", price: 300, time: "6-8 hours", bestTime: "Morning to Evening", type: "Theme Park & Adventure" },
    { id: 3, name: "Universal Studios Singapore Ticket", price: 350, time: "Full Day", bestTime: "Morning", type: "Theme Park Experience" },
    { id: 4, name: "Singapore Zoo & Night Safari", price: 280, time: "6 hours", bestTime: "Morning & Night", type: "Wildlife Experience" },
    { id: 5, name: "Marina Bay Sands SkyPark Access", price: 100, time: "1-2 hours", bestTime: "Sunset or Night", type: "Skyline Viewing" },
    { id: 6, name: "Singapore Flyer Giant Wheel", price: 200, time: "40 minutes", bestTime: "Evening", type: "City View Experience" },
    { id: 7, name: "River Safari Boat Ride", price: 180, time: "1-2 hours", bestTime: "Morning", type: "Family & Nature" },
    { id: 8, name: "Jurong Bird Park Visit", price: 160, time: "2-3 hours", bestTime: "Morning", type: "Wildlife/Nature" },
    { id: 9, name: "Nightlife & Clarke Quay Cruise", price: 250, time: "2 hours", bestTime: "Night", type: "Entertainment & Dining" },
    { id: 10, name: "Shopping at Orchard Road Guided Tour", price: 120, time: "2-3 hours", bestTime: "Afternoon", type: "Luxury Shopping Experience" },
  ];

  const itinerary = [
    "Day 1: Arrival at Changi International Airport. Private transfer to hotel and check-in. Evening: Visit Marina Bay Sands SkyPark for panoramic city views. Enjoy light & water show at Marina Bay. Dinner at Clarke Quay riverside dining area.",
    "Day 2: Morning: Visit Gardens by the Bay including Cloud Forest and Flower Dome. Afternoon: Explore Chinatown for cultural sights and street food. Evening: Shop along Orchard Road. Return to hotel.",
    "Day 3: Day trip to Sentosa Island. Activities include Cable Car ride, S.E.A. Aquarium visit, and Universal Studios Singapore (optional). Relax at Siloso Beach. Return by night.",
    "Day 4: Morning: Visit Singapore Zoo or River Safari. Afternoon: Explore Little India & Kampong Glam for cultural immersion. Evening: Night Safari with tram ride through wildlife park.",
    "Day 5: Morning: Breakfast and check-out. Optional visit to Jewel Changi Airport Rain Vortex and shops before departure transfer to airport."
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
      title: 'Singapore Tour',
      desc: `Singapore tour including: ${chosen.map(c => c.name).join(', ')}`,
      img: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8c2luZ2Fwb3JlfGVufDB8fDB8fHww',
      price: totalPrice,
    });
    alert("Plan added successfully!");
  };

  return (
    <>
      <div className="singapore-banner">
        <h1 className="banner-title">EXPLORE SINGAPORE</h1>
        <p className="banner-subtitle">Uncover the Charm of the Lion City</p>
      </div>

      <div className="dubai-page">
        <div className="video-container">
          <iframe
            width="100%"           
            height="400"
            src="https://www.youtube.com/embed/Qos4eoL9o3U"
            title="Singapore Travel Guide"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <h1>Discover Singapore</h1>
        <p className="description">
         Discover Singapore – a dynamic island city-state that blends modern marvels with rich cultural heritage. Stroll through futuristic gardens, shop in luxury districts, explore ethnic enclaves, and indulge in diverse culinary delights. Whether it’s thrilling rides at Sentosa or tranquil walks in the Botanic Gardens, Singapore offers a perfect mix of excitement and elegance.
        </p>
        <hr />

        <section className="itinerary-section">
          <h2>Tour Itinerary</h2>
          <ol>
            {itinerary.map((line, idx) => (
              <li key={idx}>{line}</li>
            ))}
          </ol>
          <p className='description'> *Applicable for regular plans only.</p>
        </section>

        <hr />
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

export default Singapore;
