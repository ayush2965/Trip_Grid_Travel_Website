import React, { useState } from 'react';
import './specific_destinations.css';
import { usePlan } from '../../context/PlanContext';

const Paragliding = () => {
  const { addPlan } = usePlan();

  const locations = [
    { id: 1, name: 'Bir Billing, Himachal Pradesh', price: 3000, duration: '20–30 min' },
    { id: 2, name: 'Manali Solang Valley, Himachal Pradesh', price: 2800, duration: '15–25 min' },
    { id: 3, name: 'Nainital, Uttarakhand', price: 2500, duration: '10–20 min' },
    { id: 4, name: 'Kamshet, Maharashtra', price: 3500, duration: '15–30 min' },
    { id: 5, name: 'Rishikesh, Uttarakhand', price: 3000, duration: '10–15 min' },
    { id: 6, name: 'Panchgani, Maharashtra', price: 3200, duration: '15–20 min' },
    { id: 7, name: 'Gangtok, Sikkim', price: 4000, duration: '20–30 min' },
    { id: 8, name: 'Shillong, Meghalaya', price: 3800, duration: '15–25 min' },
    { id: 9, name: 'Arambol Beach, Goa', price: 2500, duration: '10–15 min' },
    { id: 10, name: 'Vagamon, Kerala', price: 3000, duration: '15–20 min' },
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
      title: 'Paragliding Adventure',
      desc: `Paragliding adventure including: ${chosen.map(c => c.name).join(', ')}`,
      img: 'https://images.wallpapersden.com/image/download/paragliding-sky-flight_Z2dnamuUmZqaraWkpJRnamtlrWZrZWU.jpg',
      price: totalPrice,
    });
    alert('Plan added successfully!');
  };

  const itinerary = [
    "Paragliding is typically carried out from designated launch sites with favorable wind conditions. Before the flight, pilots provide a briefing on safety procedures, takeoff and landing instructions, and expected flight duration.",
    "Essential Gear: Comfortable sportswear, sturdy shoes, a helmet, harness, gloves, sunglasses, and a windproof jacket to stay protected during the flight.",
    "Flight Equipment: Certified paraglider wing, reserve parachute, radio communication device, GPS tracker, and variometer for altitude monitoring.",
    "Safety Measures: Pre-flight weather checks, experienced instructors or tandem pilots, proper harness fitting, emergency landing protocols, and mandatory safety briefings.",
    "Other Important Considerations: Choose licensed operators, avoid flying in bad weather, follow pilot instructions strictly, keep valuables secured, and stay calm to fully enjoy the aerial experience."
  ];

  return (
    <>
      <div className="paragliding-banner">
        <h1 className="banner-title">SOAR ABOVE THE HORIZON</h1>
        <p className="banner-subtitle">
          Experience the thrill of flight, witness stunning landscapes from the sky, and let the winds guide your adventure.
        </p>
      </div>

      <div className="dubai-page">
        {/* YouTube Video */}
        <div className="video-container">
          <iframe
            width="100%"
            height="400"
            src="https://www.youtube.com/embed/JNp_uS9K9II?si=UFZplzQbEMS5qHQY"
            title="Paragliding Travel Guide"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <h1>Fly. Glide. Experience.</h1>
        <p className="description">
          Discover the best paragliding spots with trusted flight guides and expert tips.
          Whether you're a first-time flyer or seeking advanced tandem experiences, find easy-to-follow details on launch sites, wind conditions, flight durations, and scenic highlights.
          We help you prepare with gear recommendations, safety advice, and professional pilot options—so you can relax, take off, and enjoy the ultimate aerial adventure.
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
          <h2>Our Paragliding Experiences</h2>
          <table className="table">
            <thead>
              <tr>
                <th>Select</th>
                <th>Location</th>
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
          <p className='description'> *More plans coming soon.</p>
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

export default Paragliding;
