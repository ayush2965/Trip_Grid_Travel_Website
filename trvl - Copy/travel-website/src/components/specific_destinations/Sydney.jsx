import React, { useState } from 'react';
import "./specific_destinations.css";
import { usePlan } from '../../context/PlanContext';

const Sydney = () => {
  const { addPlan } = usePlan();

  const locations = [
    { id: 1, name: "Sydney Opera House Tour", price: 120, time: "1.5 hours", bestTime: "Morning", type: "Cultural & Architecture" },
    { id: 2, name: "Sydney Harbour Bridge Climb", price: 300, time: "3 hours", bestTime: "Sunrise or Sunset", type: "Adventure Experience" },
    { id: 3, name: "Taronga Zoo Entry + Ferry", price: 90, time: "4 hours", bestTime: "Morning", type: "Wildlife & Family" },
    { id: 4, name: "Blue Mountains Day Tour", price: 250, time: "Full Day", bestTime: "Morning", type: "Nature & Scenic Views" },
    { id: 5, name: "Bondi to Coogee Walk with Guide", price: 60, time: "2-3 hours", bestTime: "Morning or Evening", type: "Beachside Walk" },
    { id: 6, name: "SEA LIFE Sydney Aquarium", price: 80, time: "1.5-2 hours", bestTime: "Afternoon", type: "Family & Marine Life" },
    { id: 7, name: "Darling Harbour Dinner Cruise", price: 180, time: "2-3 hours", bestTime: "Night", type: "Dining Experience" },
    { id: 8, name: "Sydney Tower Eye Observation Deck", price: 100, time: "1 hour", bestTime: "Sunset", type: "City Views" },
    { id: 9, name: "Featherdale Wildlife Park & Kangaroo Feeding", price: 120, time: "3 hours", bestTime: "Morning", type: "Wildlife Adventure" },
    { id: 10, name: "Manly Beach Ferry Tour", price: 70, time: "2 hours", bestTime: "Afternoon", type: "Relaxing Coastal Ride" },
  ];

  const itinerary = [
    "Day 1: Arrival at Sydney Kingsford Smith Airport. Private transfer to hotel and check-in. Evening: Relax at Bondi Beach followed by coastal walk to Coogee. Dinner at a beachfront café. Return to hotel.",
    "Day 2: Morning: Visit Sydney Opera House for a guided tour. Walk through Royal Botanic Garden to Mrs. Macquarie’s Chair. Afternoon: Lunch at Circular Quay, followed by Sydney Harbour Bridge Climb experience. Evening: Free time at Darling Harbour.",
    "Day 3: Morning: Ferry ride to Taronga Zoo with animal encounters and views of the harbour. Afternoon: Return to city and explore The Rocks historic district. Visit local markets and art galleries. Dinner at a rooftop restaurant with sunset view.",
    "Day 4: Day trip to Blue Mountains: Scenic World cableway & railway ride, Echo Point, and view of the Three Sisters rock formation. Bushwalk to Katoomba Falls. Picnic lunch. Return by evening.",
    "Day 5: Morning: Relaxed breakfast and check-out. Optional visit to SEA LIFE Aquarium or souvenir shopping at Paddy’s Market. Transfer to airport for departure."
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
      title: 'Sydney Tour',
      desc: `Sydney tour including: ${chosen.map(c => c.name).join(', ')}`,
      img: 'https://i.pinimg.com/1200x/4c/49/75/4c497530e4aaca38ef7da0855cb3f58c.jpg',
      price: totalPrice,
    });
    alert("Plan added successfully!");
  };

  return (
    <>
      <div className="sydney-banner">
        <h1 className="banner-title">EXPLORE SYDNEY</h1>
        <p className="banner-subtitle">Discover the vibrant spirit of Sydney with unforgettable experiences!</p>
      </div>

      <div className="dubai-page">
        <div className="video-container">
          <iframe
            width="100%"
            height="400"
            src="https://www.youtube.com/embed/2QVwEWIKMI8"
            title="Sydney Travel Guide"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <h1>Discover Sydney</h1>
        <p className="description">
          Explore Sydney, Australia’s dazzling harbour city known for its iconic landmarks, laid-back beach culture, and world-class experiences. From the architectural wonder of the Sydney Opera House to breathtaking coastal walks and encounters with unique wildlife, Sydney blends natural beauty with urban sophistication. Perfect for both adventure seekers and relaxation lovers, our tailored Sydney travel plans offer everything from stunning views atop the Harbour Bridge to serene ferry rides, vibrant street markets, and unforgettable day trips to the Blue Mountains.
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
                <th>Cost (₹)</th>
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

export default Sydney;
