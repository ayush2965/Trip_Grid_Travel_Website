import React, { useState } from 'react';
import './specific_destinations.css';
import { usePlan } from '../../context/PlanContext';

const Tokyo = () => {
  const { addPlan } = usePlan();

  const locations = [
    { id: 1, name: 'Tokyo Skytree Observatory', price: 400, time: '2 hours', bestTime: 'Evening (Sunset/Night View)', type: 'Sightseeing' },
    { id: 2, name: 'Sushi-Making Workshop', price: 300, time: '2-3 hours', bestTime: 'Morning to Afternoon', type: 'Culinary Experience' },
    { id: 3, name: 'Disneyland/DisneySea Full-Day Pass', price: 700, time: '8-10 hours', bestTime: 'Full Day', type: 'Theme Park' },
    { id: 4, name: 'Traditional Tea Ceremony', price: 250, time: '1-2 hours', bestTime: 'Morning or Afternoon', type: 'Cultural Experience' },
    { id: 5, name: 'Shibuya & Harajuku Walking Tour', price: 350, time: '3-4 hours', bestTime: 'Evening or Night', type: 'City Tour' },
    { id: 6, name: 'Mount Fuji Day Trip (Lake Kawaguchi & Hakone)', price: 1200, time: '10-12 hours', bestTime: 'Morning (Full Day)', type: 'Nature & Sightseeing' },
    { id: 7, name: 'Tsukiji Fish Market Food Tour', price: 500, time: '3 hours', bestTime: 'Morning (Early)', type: 'Food Tour' },
    { id: 8, name: 'Akihabara Anime & Gaming Experience', price: 300, time: '3-4 hours', bestTime: 'Afternoon to Evening', type: 'Entertainment & Shopping' },
    { id: 9, name: 'Tokyo Imperial Palace East Gardens', price: 200, time: '2-3 hours', bestTime: 'Morning or Afternoon', type: 'Historical & Cultural' },
    { id: 10, name: 'Robot Restaurant Show (Shinjuku)', price: 600, time: '1.5-2 hours', bestTime: 'Evening', type: 'Entertainment Show' }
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
      title: 'Tokyo Tour',
      desc: `Tokyo tour including: ${chosen.map(c => c.name).join(', ')}`,
      img: 'https://tse2.mm.bing.net/th/id/OIP.iV1qiuW780JRtC5e90azfgHaE6?pid=Api&P=0&h=180',
      price: totalPrice,
    });
    alert('Plan added successfully!');
  };

  const itinerary = [
    "Day 1: Arrival at Narita/Haneda Airport. Private transfer to hotel and welcome drink. Evening: Explore Shinjuku's vibrant nightlife and neon streets. Dinner at a local Izakaya. Overnight stay in Tokyo.",
    "Day 2: Morning: Traditional visit to Senso-ji Temple in Asakusa and stroll along Nakamise Street. Afternoon: Experience an authentic Japanese tea ceremony. Evening: Visit Tokyo Skytree for panoramic city views. Return to hotel.",
    "Day 3: Full-day: Enjoy a magical experience at Tokyo Disneyland or DisneySea. Attractions, shows, and themed dining. Evening: Shop and explore in Harajuku or Omotesando. Return to hotel.",
    "Day 4: Morning: Sushi-making class with expert chef. Visit Meiji Shrine and explore Yoyogi Park. Afternoon: Mount Fuji day trip to Lake Kawaguchi and Hakone. Evening: Dinner in Shibuya and crossing the iconic Shibuya Scramble.",
    "Day 5: Morning: Visit Tsukiji Fish Market for breakfast and local snacks. Explore Akihabara for anime and gaming shops. Afternoon: Relax at Tokyo Imperial Palace Gardens. Evening: Watch the Robot Restaurant Show before transfer to airport for departure."
  ];

  return (
    <>
      <div className="tokyo-banner">
        <h1 className="banner-title">EXPLORE TOKYO</h1>
        <p className="banner-subtitle">Experience the fusion of tradition and tech in Tokyo!</p>
      </div>

      <div className="dubai-page">
        {/* YouTube Video */}
        <div className="video-container">
          <iframe
            width="100%"
            height="400"
            src="https://www.youtube.com/embed/6DQxRQb9dCE"
            title="Tokyo Travel Guide"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <h1>Discover Tokyo</h1>
        <p className="description">
          Tokyo, Japan’s bustling capital, is a mesmerizing mix of ultramodern innovation and deep-rooted tradition. From ancient temples and peaceful gardens to futuristic skylines and anime culture, every corner offers a new adventure. Savor world-class cuisine, high-tech wonders, cherry blossoms, and vibrant street fashion all in one city.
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
                <th>Approx. Cost (¥)</th>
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
          <h2>Total Price: ¥{totalPrice}</h2>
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

export default Tokyo;
