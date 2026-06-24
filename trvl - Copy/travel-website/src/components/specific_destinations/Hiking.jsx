import React, { useState } from 'react';
import './specific_destinations.css';
import { usePlan } from '../../context/PlanContext';

const Hiking = () => {
  const { addPlan } = usePlan();

  const locations = [
    { id: 1, name: 'Triund Trek, Himachal Pradesh', price: 2500, duration: '2 Days' },
    { id: 2, name: 'Valley of Flowers, Uttarakhand', price: 4500, duration: '4 Days' },
    { id: 3, name: 'Har Ki Dun Trek, Uttarakhand', price: 5500, duration: '5 Days' },
    { id: 4, name: 'Sandakphu Trek, West Bengal', price: 6000, duration: '6 Days' },
    { id: 5, name: 'Kedarkantha Trek, Uttarakhand', price: 5000, duration: '5 Days' },
    { id: 6, name: 'Rajmachi Trek, Maharashtra', price: 1800, duration: '2 Days' },
    { id: 7, name: 'Tadiandamol Trek, Karnataka', price: 2000, duration: '2 Days' },
    { id: 8, name: 'Chadar Frozen River Trek, Ladakh', price: 25000, duration: '9 Days' },
    { id: 9, name: 'Nag Tibba Trek, Uttarakhand', price: 3000, duration: '3 Days' },
    { id: 10, name: 'Chembra Peak Trek, Kerala', price: 2200, duration: '1 Day' },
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
      title: 'Hiking Adventure',
      desc: `Hiking adventure including: ${chosen.map(c => c.name).join(', ')}`,
      img: 'https://planningyouradventure.co.uk/wp-content/uploads/2020/06/local-hiking-group-1024x682.jpg',
      price: totalPrice,
    });
    alert('Plan added successfully!');
  };

  const itinerary = [
    "Hiking is typically carried out in well-marked trails, starting with a briefing on the route, safety instructions, and estimated time to complete the hike. Hikers maintain a steady pace, take short breaks for hydration, and enjoy scenic viewpoints before returning to the base or camp.",
    "Essential Gear: Comfortable hiking shoes or boots, weather-appropriate clothing (layers, waterproof jackets), a sturdy backpack, water bottles or hydration packs, and lightweight snacks or energy bars.",
    "Navigation Tools: Physical trail maps, compass, GPS device or mobile app with offline maps to avoid getting lost on unfamiliar routes.",
    "Safety Equipment: First aid kit, whistle, flashlight or headlamp, trekking poles for rough terrain, multi-tool or knife, and an emergency blanket for unexpected overnight stays.",
    "Other Important Considerations: Plan according to your fitness level, start early to avoid hiking in the dark, follow 'Leave No Trace' principles, carry necessary permits if required, and always check weather conditions before heading out."
  ];

  return (
    <>
      <div className="hiking-banner">
        <h1 className="banner-title">EMBRACE THE TRAILS</h1>
        <p className="banner-subtitle">Discover breathtaking hikes, conquer scenic paths, and reconnect with nature’s wonders.</p>
      </div>

      <div className="dubai-page">
        {/* YouTube Video */}
        <div className="video-container">
          <iframe
            width="100%"
            height="400"
            src="https://www.youtube.com/embed/-pwz-WHVMsI?si=6XN1Fx2m4EHEzpZG"
            title="Hiking Travel Guide"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <h1>Hike. Explore. Repeat.</h1>
        <p className="description">
          Explore hand-picked trails with trusted route guides and practical tips.
          Whether you're an occasional day‑hiker or planning a multi‑day trek, find easy-to-follow trail summaries, trailhead logistics, elevation profiles, and user photos.
          We help you plan with gear essentials, safety advice, and route options tailored to your experience—so you can worry less and enjoy more.
        </p>
        <hr />

        <section className="itinerary-section">
          <h2>Plan Details</h2>
          <ol>
            {itinerary.map((line, idx) => (
              <li key={idx}>{line}</li>
            ))}
          </ol>
          <p className='description'> *Applicable for regular plans only.</p>
        </section>
        <hr />

        <section className="locations-section">
          <h2>Our Hikes</h2>
          <table className="table">
            <thead>
              <tr>
                <th>Select</th>
                <th>Trek Name</th>
                <th>Price (₹)</th>
                <th>Duration</th>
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
                  <td>{loc.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className='description'> *More hikes coming soon.</p>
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

export default Hiking;
