import React, { useState } from 'react';
import "./specific_destinations.css";
import { usePlan } from '../../context/PlanContext';

const Paris = () => {
  const { addPlan } = usePlan();

  const locations = [
    { id: 1, name: 'Eiffel Tower Summit Visit', price: 12000, time: '2-3 hours', bestTime: 'Morning or Sunset', type: 'Sightseeing' },
    { id: 2, name: 'Louvre Museum & Seine River Cruise', price: 10000, time: '4-5 hours', bestTime: 'Morning or Afternoon', type: 'Museum/Cruise' },
    { id: 3, name: 'Versailles Palace Day Trip', price: 14000, time: '6-7 hours', bestTime: 'Morning', type: 'Heritage Tour' },
    { id: 4, name: 'Montmartre & Sacré-Cœur Walking Tour', price: 8000, time: '3 hours', bestTime: 'Morning or Evening', type: 'Walking Tour/Culture' },
    { id: 5, name: 'Disneyland Paris Experience', price: 15000, time: 'Full Day', bestTime: 'Morning to Evening', type: 'Theme Park/Family Fun' },
    { id: 6, name: 'Notre-Dame Cathedral & Latin Quarter Tour', price: 7500, time: '3 hours', bestTime: 'Morning or Afternoon', type: 'Cultural Tour' },
    { id: 7, name: 'Wine Tasting in a Parisian Cellar', price: 9500, time: '2 hours', bestTime: 'Evening', type: 'Food & Drink Experience' },
    { id: 8, name: 'Moulin Rouge Cabaret Show', price: 13000, time: '3 hours', bestTime: 'Night', type: 'Entertainment/Show' },
    { id: 9, name: 'Champs-Élysées Shopping & Arc de Triomphe', price: 7000, time: '2-3 hours', bestTime: 'Afternoon', type: 'Shopping/Sightseeing' },
    { id: 10, name: 'Seine River Luxury Dinner Cruise', price: 11000, time: '2-3 hours', bestTime: 'Evening', type: 'Luxury Dining/Experience' },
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
      title: 'Paris Tour',
      desc: `Paris tour including: ${chosen.map(c => c.name).join(', ')}`,
      img: 'http://media.architecturaldigest.com/photos/57f50f25c23fd94674c570d0/master/pass/paris-most-beautiful-places-2.jpg',
      price: totalPrice,
    });
    alert('Plan added successfully!');
  };

  const itinerary = [
    "Day 1: Arrival at Charles de Gaulle Airport. Private transfer to hotel and check-in. Evening: Relaxing dinner cruise on the Seine River with Eiffel Tower views.",
    "Day 2: Morning: Eiffel Tower summit experience. Afternoon: Explore Champs-Élysées, Arc de Triomphe, and enjoy a Parisian café lunch. Evening: Leisure time or optional cabaret show at Moulin Rouge.",
    "Day 3: Morning: Guided tour of the Louvre Museum and its masterpieces. Afternoon: Notre-Dame Cathedral and Latin Quarter walking tour. Evening: Free time for shopping or wine tasting.",
    "Day 4: Full-day trip to the Palace of Versailles. Tour the royal apartments and gardens, followed by a picnic lunch in the gardens. Evening return to Paris for dinner.",
    "Day 5: Morning: Explore Montmartre, visit Sacré-Cœur Basilica, and enjoy city views. Afternoon: Optional Disneyland Paris experience or souvenir shopping. Evening: Final Parisian dinner and airport transfer."
  ];

  return (
    <>
      <div className="paris-banner">
        <h1 className="banner-title">EXPLORE PARIS</h1>
        <p className="banner-subtitle">Live the elegance of Paris with our exclusive plans!</p>
      </div>

      <div className="dubai-page">
        <div className="video-container">
          <iframe
            width="100%"
            height="400"
            src="https://www.youtube.com/embed/jqI7py5QVV0"
            title="Paris Travel Guide"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <h1>Discover Paris</h1>
        <p className="description">
          Paris, the City of Light, is a timeless destination known for its romance, art, architecture, and cuisine. From iconic landmarks like the Eiffel Tower to charming streets in Montmartre, Paris offers an unforgettable blend of elegance and history.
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

export default Paris;
