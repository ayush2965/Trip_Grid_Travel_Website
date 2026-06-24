import React, { useState } from 'react';
import "./specific_destinations.css";
import { usePlan } from '../../context/PlanContext';

const Rome = () => {
  const { addPlan } = usePlan();


  const locations = [
    { id: 1, name: 'Colosseum & Roman Forum Tour', price: 9000, time: '3 hours', bestTime: 'Morning', type: 'Historical Tour' },
    { id: 2, name: 'Vatican Museums & Sistine Chapel', price: 10500, time: '4-5 hours', bestTime: 'Morning', type: 'Cultural/Museum' },
    { id: 3, name: 'Trevi Fountain & Spanish Steps Walk', price: 5000, time: '2 hours', bestTime: 'Evening', type: 'Walking Tour' },
    { id: 4, name: 'Trastevere Food & Wine Tasting', price: 8000, time: '3 hours', bestTime: 'Evening', type: 'Food & Drink' },
    { id: 5, name: 'Villa Borghese E-bike Tour', price: 6000, time: '2-3 hours', bestTime: 'Morning or Afternoon', type: 'Outdoor/Adventure' },
    { id: 6, name: 'Pantheon & Piazza Navona Guided Tour', price: 5500, time: '2 hours', bestTime: 'Morning', type: 'Cultural/Sightseeing' },
    { id: 7, name: 'Catacombs of Rome Underground Tour', price: 7000, time: '2 hours', bestTime: 'Morning or Afternoon', type: 'Historical/Adventure' },
    { id: 8, name: 'Cooking Class: Make Your Own Pasta & Gelato', price: 8500, time: '3 hours', bestTime: 'Afternoon', type: 'Culinary Experience' },
    { id: 9, name: 'St. Peter’s Basilica Dome Climb', price: 6500, time: '2 hours', bestTime: 'Morning', type: 'Religious/Sightseeing' },
    { id: 10, name: 'Evening Tiber River Cruise with Dinner', price: 10000, time: '2-3 hours', bestTime: 'Evening', type: 'Luxury Dining/Experience' },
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
      title: 'Rome Tour',
      desc: `Rome tour including: ${chosen.map(c => c.name).join(', ')}`,
      img: 'https://i.pinimg.com/1200x/87/d8/02/87d80227d335a4906251c266bc46bc0a.jpg',
      price: totalPrice,
    });
    alert('Plan added successfully!');
  };

  const itinerary = [
    "Day 1: Arrival at Rome Fiumicino Airport, private transfer to hotel, check-in and welcome drink. Evening: Leisure walk to Piazza Navona and Campo de' Fiori, optional dinner in a traditional Roman trattoria. Return to hotel for overnight stay.",
    "Day 2: Morning: Breakfast at hotel. Visit the Colosseum with skip-the-line entry, followed by Roman Forum and Palatine Hill. Afternoon: Guided tour through Capitoline Hill and Piazza Venezia. Evening: Enjoy dinner near the Trevi Fountain and toss a coin for good luck.",
    "Day 3: Morning: Breakfast at hotel. Explore Vatican Museums including the Sistine Chapel. Continue to St. Peter’s Basilica and climb the dome for panoramic views. Afternoon: Lunch at a nearby café, free time to explore Vatican gardens or Castel Sant'Angelo. Evening: Return to hotel, optional wine tasting session.",
    "Day 4: Morning: Breakfast. Head to Spanish Steps, shopping along Via del Corso. Visit the Pantheon and Piazza del Popolo. Afternoon: Enjoy lunch in the Trastevere neighborhood, known for its local charm. Evening: Sunset walk along the Tiber River and dinner with live music.",
    "Day 5: Morning: Breakfast and check-out. Visit local markets or take a short bike tour of Villa Borghese Gardens. Afternoon: Optional visit to Basilica di San Clemente or relax at a café with gelato. Private transfer to Rome Airport for departure."
  ];

  return (
    <>
      <div className="rome-banner">
        <h1 className="banner-title">EXPLORE ROME</h1>
        <p className="banner-subtitle">Live the legacy of Rome with timeless elegance!</p>
      </div>

      <div className="dubai-page">
        <div className="video-container">
          <iframe
            width="100%"
            height="400"
            src="https://www.youtube.com/embed/bNPjaE_bj9Q"
            title="Rome Travel Guide"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <h1>Discover Rome</h1>
        <p className="description">
          Step into the Eternal City and explore centuries of art, architecture, and charm. Rome blends ancient history with vibrant street life, offering awe-inspiring landmarks, delicious cuisine, and timeless romance. From the Colosseum to the Vatican, every corner of Rome tells a story.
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

export default Rome;
