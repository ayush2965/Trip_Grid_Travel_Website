import React, { useState } from 'react';
import "./specific_destinations.css";
import { usePlan } from '../../context/PlanContext';

const London = () => {
  const { addPlan } = usePlan();

  
  const locations = [
    { id: 1, name: "London Eye Fast-Track Ticket", price: 4500, time: "1-2 hours", bestTime: "Afternoon to Evening", type: "Sightseeing" },
    { id: 2, name: "Buckingham Palace Tour", price: 5000, time: "2-3 hours", bestTime: "Morning", type: "Cultural & Heritage" },
    { id: 3, name: "West End Theatre Show", price: 6000, time: "3 hours", bestTime: "Evening", type: "Entertainment" },
    { id: 4, name: "Windsor Castle Day Tour", price: 7500, time: "6-7 hours", bestTime: "Morning to Afternoon", type: "Heritage & Sightseeing" },
    { id: 5, name: "British Museum Guided Visit", price: 3000, time: "2-3 hours", bestTime: "Morning or Afternoon", type: "Museum & History" },
    { id: 6, name: "Thames River Cruise with Dinner", price: 6500, time: "3 hours", bestTime: "Evening", type: "Dining Experience" },
    { id: 7, name: "Stonehenge & Bath Full-Day Trip", price: 8500, time: "10-11 hours", bestTime: "Morning", type: "Historical Tour" },
    { id: 8, name: "Tower of London & Crown Jewels", price: 4000, time: "3 hours", bestTime: "Morning", type: "History & Culture" },
    { id: 9, name: "Hyde Park Cycling Tour", price: 2000, time: "1-2 hours", bestTime: "Morning or Afternoon", type: "Leisure & Nature" },
    { id: 10, name: "Oxford Street Shopping Experience", price: 3000, time: "2-4 hours", bestTime: "Afternoon", type: "Shopping & Leisure" },
    { id: 11, name: "Madame Tussauds London", price: 3500, time: "2-3 hours", bestTime: "Morning or Afternoon", type: "Entertainment & Museum" },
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
      title: 'London Tour',
      desc: `London tour including: ${chosen.map(c => c.name).join(', ')}`,
      img: 'https://m.media-amazon.com/images/I/71voa4XxwhL.jpg',
      price: totalPrice,
    });
    alert('Plan added successfully!');
  };

  const itinerary = [
    "Day 1: Arrival at Heathrow Airport. Private transfer to hotel and check-in. Evening: Walk along the South Bank, enjoy dinner near Tower Bridge, and relax by the River Thames. Overnight stay.",
    "Day 2: Morning: Visit Buckingham Palace for the Changing of the Guard. Stroll through St. James's Park to Big Ben and Westminster Abbey. Afternoon: Ride the London Eye for panoramic city views. Dinner in Covent Garden.",
    "Day 3: Morning: Explore the British Museum and its world-class exhibits. Afternoon: Shopping at Oxford Street or Bond Street. Evening: Optional West End theatre show experience.",
    "Day 4: Full-day trip to Windsor Castle — tour the royal residence, visit St. George’s Chapel, and walk the beautiful grounds. Return to London by evening.",
    "Day 5: Morning: Walk through Hyde Park or visit the Natural History Museum. Optional ride on a classic red double-decker bus. Hotel check-out and transfer to airport."
  ];

  return (
    <>
      <div className="london-banner">
        <h1 className="banner-title">EXPLORE LONDON</h1>
        <p className="banner-subtitle">Uncover Royal Heritage & Modern Marvels in London.</p>
      </div>

      <div className="dubai-page">
        {/* YouTube Video */}
        <div className="video-container">
          <iframe
            width="100%"
            height="400"
            src="https://www.youtube.com/embed/-bz3vT4lODY"
            title="London Travel Guide"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <h1>Discover London</h1>
        <p className="description">
          Step into the heart of the United Kingdom with London – a city where centuries of royal history blend seamlessly with modern-day culture. Marvel at iconic landmarks like Big Ben and Buckingham Palace, stroll through lush royal parks, shop in world-famous districts, and enjoy afternoon tea by the Thames. Whether you're riding the London Eye or exploring hidden gems in Soho, London offers a unique and unforgettable urban adventure for every traveler.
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

export default London;
