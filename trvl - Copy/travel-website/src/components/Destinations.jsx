import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Destinations.css";
import { usePlan } from "../context/PlanContext";

function Destinations() {
  const { addPlan } = usePlan();
  const navigate = useNavigate();
  const [showMore, setShowMore] = useState(false);
  const [showAdventures, setShowAdventures] = useState(false);
  const [showMoreIndia, setShowMoreIndia] = useState(false);
  const [selected, setSelected] = useState(null);

  const DestinationCard = ({ title, desc, img, travellerType, details }) => (
    <div className="destination-card">
      <img src={img} alt={title} />
      <div className="card-content">
        <h3>{title}</h3>
        <p>{desc}</p>
        <div className="button-group">
          <button
            className="view-more-btn"
            onClick={() => setSelected({ title, img, travellerType, details })}
          >
            View More
          </button>
          <button
            className="add-plan-btn"
            onClick={() => addPlan({ title, desc, img })}
          >
            Add Plan
          </button>
        </div>
      </div>
    </div>
  );
  const destinations = [
    {
      title: "Maldives",
      desc: "Paradise awaits in the Maldives!",
      travellerType: "Perfect for couples, honeymooners, and beach lovers seeking luxury and tranquility.",
      img: "https://tse1.mm.bing.net/th/id/OIP.XYni5OITWoIJr73w8AhSYQHaEo?pid=Api&P=0&h=180",
      details: `Relax in luxurious overwater bungalows. Snorkel vibrant coral reefs teeming with life. Dive deep into crystal-clear turquoise waters. Indulge in world-class spa treatments. Enjoy candlelit dinners on the beach. Explore secluded private islands. Watch glowing plankton at night. Cruise into breathtaking sunsets. Swim alongside dolphins and manta rays. Escape into complete tropical serenity.`,
    },
    {
      title: "Paris",
      desc: "Paris exists to remind you that your dreams are real.",
      travellerType: "Ideal for romantic getaways, art enthusiasts, and culture lovers.",
      img: "http://media.architecturaldigest.com/photos/57f50f25c23fd94674c570d0/master/pass/paris-most-beautiful-places-2.jpg",
      details: `Visit the Eiffel Tower for iconic views. Stroll through the romantic streets of Montmartre. Admire timeless art at the Louvre Museum. Cruise along the Seine at sunset. Explore the majestic Notre-Dame Cathedral. Taste pastries in Parisian cafés. Walk the Champs-Élysées for shopping. Discover the art at Musée d'Orsay. Visit the Palace of Versailles nearby. Experience Parisian charm everywhere you go.`,
    },
    {
      title: "Bali",
      desc: "Discover the magical island of Bali.",
      travellerType: "Best for nature seekers, adventurers, and spiritual travelers.",
      img: "https://wallpapers.com/images/hd/bali-2000-x-1429-background-nyhjixuwylr14p9q.jpg",
      details: `Watch sunsets on Bali’s serene beaches. Discover terraced rice fields in Ubud. Visit sacred temples like Tanah Lot. Experience vibrant Balinese culture. Enjoy yoga and wellness retreats. Trek Mount Batur for sunrise views. Explore waterfalls hidden in jungles. Relax in luxurious jungle resorts. Try world-famous Balinese cuisine. Feel peace in every moment.`,
    },
    {
      title: "Dubai",
      desc: "Ride in Dubai’s Dunes.",
      travellerType: "Perfect for luxury shoppers, thrill-seekers, and family travelers.",
      img: "http://4.bp.blogspot.com/-85AYfyeeVcA/VT89_7Tq-fI/AAAAAAAAIx8/4d6tJ6D_71c/s1600/dubai-lovely-desert-hd-look.jpg",
      details: `See the Burj Khalifa touch the sky. Shop in massive malls and souks. Go dune bashing in golden deserts. Enjoy luxury like nowhere else. Stay in iconic skyscraper hotels. Dine in world-class restaurants. Skydive over Palm Jumeirah. Cruise on Dubai Creek at night. Visit the Miracle Garden in bloom. Witness innovation meet tradition.`,
    },
  ];

  const moreDestinations = [
    {
      title: "Tokyo",
      desc: "Explore the vibrant city life of Tokyo.",
      travellerType: "Perfect for foodies, technology enthusiasts, and culture explorers.",
      img: "https://tse2.mm.bing.net/th/id/OIP.iV1qiuW780JRtC5e90azfgHaE6?pid=Api&P=0&h=180",
      details: `Experience futuristic tech in Akihabara. Visit ancient temples like Senso-ji. Enjoy cherry blossoms in spring. Taste fresh sushi at Tsukiji Market. Ride the bullet train across Japan. Wander the neon lights of Shibuya. Relax in peaceful Japanese gardens. Explore museums and anime culture. Try ramen in cozy noodle bars. Tokyo blends tradition and tomorrow.`,
    },
    {
      title: "Santorini",
      desc: "Enjoy breathtaking views in Greece.",
      travellerType: "Ideal for couples, photographers, and sunset lovers.",
      img: "https://images.unsplash.com/photo-1564501049412-61c2a3083791",
      details: `Admire whitewashed buildings and blue domes. Watch famous sunsets from Oia. Swim in volcanic black-sand beaches. Dine cliffside overlooking the Aegean Sea. Visit ancient ruins like Akrotiri. Hike scenic trails between villages. Sip wine in sunlit vineyards. Sail to nearby Cycladic islands. Explore charming cobblestone streets. Santorini feels like a dream.`,
    },
    {
  title: "London",
  desc: "A city where history meets modern charm.",
  travellerType: "Perfect for history buffs, culture seekers, and city adventurers.",
  img: "https://m.media-amazon.com/images/I/71voa4XxwhL.jpg",
  details: `Marvel at the iconic Big Ben and Houses of Parliament. Stroll across Tower Bridge and visit the historic Tower of London. Wander through Hyde Park or take a boat ride on the River Thames. Explore world-class museums like the British Museum and Tate Modern. Shop in Covent Garden, Oxford Street, or at luxury boutiques in Mayfair. Experience the magic of the West End theatres. Indulge in afternoon tea or sample diverse street food at Borough Market. Capture stunning views from the London Eye. London is a blend of royal heritage, modern innovation, and vibrant street life.`,
},

    {
      title: "Rome",
      desc: "Walk through ancient history in Rome.",
      travellerType: "Perfect for history buffs, architecture enthusiasts, and food lovers.",
      img: "https://i.pinimg.com/1200x/87/d8/02/87d80227d335a4906251c266bc46bc0a.jpg",
      details: `Visit the mighty Colosseum and Roman Forum. Toss a coin in Trevi Fountain. Walk centuries-old cobblestone streets. Marvel at Vatican City's art. Climb the Spanish Steps at sunset. Savor pasta and gelato on piazzas. Admire St. Peter’s Basilica dome. Explore Trastevere's local charm. Rome is an open-air museum. Live history in every breath.`,
    },
    {
      title: "Sydney",
      desc: "Enjoy the scenic beauty of Australia.",
      travellerType: "Ideal for outdoor adventurers, surfers, and city explorers.",
      img: "https://i.pinimg.com/1200x/4c/49/75/4c497530e4aaca38ef7da0855cb3f58c.jpg",
      details: `Climb the Sydney Harbour Bridge. Visit the iconic Opera House. Surf Bondi Beach’s famous waves. Stroll Darling Harbour's waterfront. Explore the Royal Botanic Garden. Take a ferry to Manly Beach. Visit Taronga Zoo by the sea. Hike in the nearby Blue Mountains. Dine along the scenic Circular Quay. Sydney is sun, surf, and smiles.`,
    },
    {
  title: "Singapore",
  desc: "A modern city blending culture, nature, and innovation.",
  travellerType: "Ideal for foodies, city explorers, and luxury travelers.",
  img: "https://images.unsplash.com/photo-1565967511849-76a60a516170?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8c2luZ2Fwb3JlfGVufDB8fDB8fHww",
  details: `Marvel at the futuristic Gardens by the Bay and Supertree Grove. Stroll along Marina Bay Sands and enjoy skyline views. Visit Sentosa Island for beaches and theme parks. Explore cultural districts like Chinatown, Little India, and Kampong Glam. Indulge in Michelin-star street food at hawker centers. Shop on Orchard Road or at Marina Bay malls. Experience the vibrant nightlife at Clarke Quay. Take a night safari at Singapore Zoo. Walk through the lush Singapore Botanic Gardens. Singapore is a seamless mix of tradition, innovation, and tropical charm.`,
},

  ];

  const activities = [
    {
      title: "Hiking",
      desc: "Explore breathtaking trails and mountain peaks.",
      travellerType: "Perfect for adventure lovers and nature enthusiasts.",
      img: "https://planningyouradventure.co.uk/wp-content/uploads/2020/06/local-hiking-group-1024x682.jpg",
      details: `Conquer forested mountain trails. Reach panoramic summit views. Connect with nature and silence. Trek through national parks. Spot wildlife along the path. Challenge your endurance. Cross rivers and bridges. Rest by scenic lookouts. Refresh your body and mind. Hiking is soul therapy.`,
    },
    
    {
      title: "Paragliding",
      desc: "Soar like a bird above stunning landscapes.",
      travellerType: "Best for adrenaline junkies and aerial adventure seekers.",
      img: "https://images.wallpapersden.com/image/download/paragliding-sky-flight_Z2dnamuUmZqaraWkpJRnamtlrWZrZWU.jpg",
      details: `Launch from cliffs and mountain tops. Glide over valleys and oceans. Experience the freedom of flight. Feel the wind carry you forward. Take in surreal panoramic views. Tandem with expert instructors. Safe and thrilling for all. Land with a heart full of awe. Paragliding is pure sky magic. Fly like never before.`,
    },
    {
     title: "Scuba Diving",
      desc: "Dive into the deep blue and discover marine life.",
      travellerType: "Ideal for underwater explorers and thrill seekers.",
      img: "https://images.unsplash.com/photo-1558979158-65a1eaa08691",
      details: `Swim with vibrant sea creatures. Explore coral reefs and shipwrecks. Learn scuba with certified guides. Float in underwater silence. See colors like never before. Capture amazing GoPro footage. Visit top dive spots worldwide. Discover hidden ocean wonders. Embrace a whole new world. Diving reveals Earth's secrets.`,
    },
    {
      title: "Desert Safari",
      desc: "Ride through the golden dunes on a thrilling safari.",
      travellerType: "Perfect for adventure travelers and culture enthusiasts.",
      img: "https://www.youregypttours.com/storage/2271/1675590109deluxe-safari-tour-dubai.jpg",
      details: `Speed over rolling sand dunes. Try sandboarding down slopes. Watch sunsets in vast deserts. Ride camels through ancient paths. Enjoy traditional Bedouin dinners. Get henna tattoos and shisha. Dance with fire and belly shows. Camp under starry desert skies. Discover desert life and legends. A thrilling cultural ride awaits.`,
    },
  ];

  const moreActivities = [
    {
      title: "Skydiving",
      desc: "Feel the adrenaline rush as you soar through the skies.",
      travellerType: "Perfect for extreme thrill-seekers and adventure lovers.",
      img: "https://wallpaperaccess.com/full/492184.jpg",
      details: `Leap from planes into the sky. Freefall with wind in your face. Open parachutes and glide calmly. Soar over cities or islands. Capture the dive on camera. Tandem jumps with pros. Safe and thrilling adventure. Reach terminal velocity thrills. Test your courage and joy. Skydiving is the ultimate rush.`,
    },
    {
      title: "Surfing",
      desc: "Ride the waves at the world’s best surf spots.",
      travellerType: "Best for ocean lovers and water sport enthusiasts.",
      img: "https://www.surfingmuseum.org/wp-content/uploads/2021/12/Interesting-facts-from-the-history-of-surfing.jpg",
      details: `Catch waves on iconic beaches. Learn from surf schools. Paddle into thrilling swells. Feel the ocean’s raw power. Ride barrels and curl lines. Practice balance and patience. Bond with the surfing tribe. Explore beach towns worldwide. Surfing is a way of life. Nature meets adrenaline daily.`,
    },
    {
      title: "Rock Climbing",
      desc: "Challenge yourself on vertical rock faces.",
      travellerType: "Ideal for fitness lovers and adventure climbers.",
      img: "https://cdn.thecoolist.com/wp-content/uploads/2021/03/Rock-climbing-terminology.jpg",
      details: `Scale natural rock formations. Test strength and technique. Conquer indoor climbing gyms. Use ropes, grips, and grit. Focus your mind and body. Reach the summit with pride. Enjoy views few ever see. Climb solo or with partners. Every route is a new puzzle. Rock climbing builds resilience.`,
    },
    {
      title: "Bungee Jumping",
      desc: "Leap from dizzying heights for ultimate thrill.",
      travellerType: "For brave adventurers seeking adrenaline rush.",
      img: "https://i.pinimg.com/originals/1a/32/7e/1a327eb00e93a98d3383402a0cff4ce3.jpg",
      details: `Jump off bridges and towers. Feel your heart skip beats. Freefall into thrilling silence. Bounce and swing in joy. Embrace pure adrenaline. Safety harnessed and exhilarating. Perfect for bucket lists. Overcome fear with a leap. Capture epic photos mid-air. Bungee defines bold adventure.`,
    },
    {
      title: "Ziplining",
      desc: "Fly above forests and valleys on a zipline.",
      travellerType: "Perfect for families, friends, and nature explorers.",
      img: "https://res.cloudinary.com/whistler/image/upload/w_auto,c_scale,dpr_auto,q_auto/v1/s3/images/header/superfly-ziplines-megaheader.jpg",
      details: `Zoom above treetops and rivers. Feel the wind rush by. Safely clipped and soaring high. Glimpse birds and wildlife below. Enjoy eco-adventures in forests. Combine fun with nature walks. Great for all ages. Capture the thrill on camera. Ziplining makes nature fast. Soar with a smile every time.`,
    },
    {
      title: "White Water Rafting",
      desc: "Battle the rapids in a thrilling river ride.",
      travellerType: "Best for team adventurers and water sports lovers.",
      img: "https://res.cloudinary.com/whistler/image/upload/w_auto,c_scale,dpr_auto,q_auto/v1/s3/images/header/whitewater-rafting-tours-4.jpg",
      details: `Paddle through wild river rapids. Work as a team against currents. Bounce over thrilling whitewater. Navigate twists and drops. Splash, laugh, and get soaked. Guides ensure fun and safety. Spot riverside wildlife along the way. Perfect for cool summer action. Bond with group adventure. Rafting fuels teamwork and thrill.`,
    },
  ];
  const indianDestinations = [
  {
    title: "Jaipur",
    desc: "Step into the royal charm of the Pink City.",
    travellerType: "Perfect for history lovers, architecture buffs, and cultural explorers.",
    img: "https://plus.unsplash.com/premium_photo-1661963054563-ce928e477ff3?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8amFpcHVyfGVufDB8fDB8fHww",
    details: `Explore the majestic Amber Fort. Stroll through the vibrant bazaars of the Old City. Marvel at the intricate facade of Hawa Mahal. Visit the royal City Palace. Take in views from Nahargarh Fort. Enjoy traditional Rajasthani cuisine. Witness local artisans at work. Discover Jaipur’s colorful culture. Capture palatial beauty in every frame. Jaipur is regal and timeless.`,
  },
  {
    title: "Kerala",
    desc: "Experience God’s Own Country.",
    travellerType: "Great for nature lovers, wellness seekers, and backwater cruisers.",
    img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2VyYWxhfGVufDB8fDB8fHww",
    details: `Cruise serene backwaters on a houseboat. Explore lush tea plantations in Munnar. Enjoy Ayurvedic spa therapies. Spot wildlife in Periyar Sanctuary. Visit Chinese fishing nets in Kochi. Watch Kathakali performances. Savor fresh coconut-infused cuisine. Relax on Marari and Varkala beaches. Paddle through palm-fringed canals. Kerala is tropical bliss with culture.`,
  },
  {
    title: "Ladakh",
    desc: "Adventure and tranquility in the Himalayas.",
    travellerType: "Ideal for trekkers, bikers, and soul searchers.",
    img: "https://media.istockphoto.com/id/1218830644/photo/beautiful-lake.jpg?s=612x612&w=0&k=20&c=r5or5KmtrZE5P93cDPG2FzxWQxhZA0qeTInoXJ7qXxA=",
    details: `Ride through rugged mountain passes. Marvel at the turquoise Pangong Lake. Visit ancient monasteries like Hemis and Thiksey. Camp under starlit skies. Cross Khardung La, one of the world’s highest roads. Meet warm-hearted locals. Try Tibetan-inspired cuisine. Capture surreal mountain landscapes. Meditate in peaceful silence. Ladakh is where the soul breathes.`,
  },
  {
    title: "Goa",
    desc: "India’s ultimate beach getaway.",
    travellerType: "Perfect for beach lovers, partygoers, and foodies.",
    img: "https://plus.unsplash.com/premium_photo-1697729701846-e34563b06d47?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z29hfGVufDB8fDB8fHww",
    details: `Relax on golden beaches like Baga and Palolem. Dance all night at beach parties. Explore Portuguese forts and churches. Enjoy seafood and feni. Visit vibrant flea markets. Cruise on the Mandovi River. Try water sports and parasailing. Witness beautiful sunsets. Discover North Goa’s buzz and South Goa’s peace. Goa is carefree and coastal.`,
  },
];

const moreIndianDestinations = [
  {
    title: "Varanasi",
    desc: "Witness spiritual India on the banks of the Ganges.",
    travellerType: "Ideal for spiritual seekers and cultural travelers.",
    img: "https://varanasi.tourismindia.co.in/images/places-to-visit/headers/kashi-tour-packages-header-varanasi-tourism.jpg.jpg",
    details: `Attend the mesmerizing Ganga Aarti at Dashashwamedh Ghat. Take a boat ride at sunrise. Walk through ancient alleys. Visit Kashi Vishwanath Temple. Witness life and death at Manikarnika Ghat. Explore silk weaving traditions. Taste street food like kachori and lassi. Immerse in sacred chants. Feel the eternal spirit of India. Varanasi is spiritual awakening.`,
  },
  {
    title: "Rishikesh",
    desc: "The yoga capital of the world.",
    travellerType: "Best for wellness seekers, backpackers, and adventure lovers.",
    img: "https://cdn.pixabay.com/photo/2022/10/05/07/11/temple-7499927_1280.jpg",
    details: `Practice yoga by the Ganga. Try white water rafting in the rapids. Visit ashrams like Parmarth Niketan. Watch the soulful Ganga Aarti. Cross the iconic Laxman Jhula bridge. Hike to waterfalls in the hills. Enjoy Ayurvedic massages. Meditate in caves. Eat organic food in riverside cafés. Rishikesh rejuvenates body and soul.`,
  },
  {
    title: "Udaipur",
    desc: "The City of Lakes and royal heritage.",
    travellerType: "Perfect for romantic getaways, history buffs, and culture enthusiasts.",
    img: "https://t3.ftcdn.net/jpg/04/07/92/88/360_F_407928839_Ao1mzTQPyWjGLCjMr5awzqbeOFA3nzKo.jpg",
    details: `Cruise on Lake Pichola with a view of the City Palace. Visit Jag Mandir and Jagdish Temple. Explore the intricate architecture of the royal palaces. Wander through colorful bazaars. Watch traditional Rajasthani dance and music shows. Savor authentic Dal Baati Churma. Enjoy sunset views from Sajjangarh Fort. Udaipur is a royal experience amidst serene lakes.`,
},
{
    title: "Hampi",
    desc: "A UNESCO World Heritage site of ancient ruins and temples.",
    travellerType: "Ideal for history lovers, backpackers, and photographers.",
    img: "https://media.istockphoto.com/id/137340137/photo/vittala-temple-stone-chariot-hampi-karnataka-india.jpg?s=612x612&w=0&k=20&c=HMFrtHk2QCPENR6bBncce0Xz46Lg49w-HSOrb5qyU2E=",
    details: `Explore the Vijayanagara Empire ruins scattered across a surreal landscape. Visit Virupaksha Temple and Vittala Temple with its iconic stone chariot. Watch the sunset from Matanga Hill. Cycle through ancient pathways. Discover boulder-strewn landscapes and hidden carvings. Take a coracle ride on the Tungabhadra River. Hampi is a journey back in time.`,
},
{
    title: "Darjeeling",
    desc: "The Queen of the Hills with breathtaking Himalayan views.",
    travellerType: "Best for nature lovers, tea enthusiasts, and families.",
    img: "https://images.unsplash.com/photo-1622308644420-b20142dc993c?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGFyamVlbGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    details: `Witness sunrise at Tiger Hill with views of Kanchenjunga. Ride the iconic Darjeeling Himalayan Railway toy train. Stroll through lush tea gardens and sip world-famous Darjeeling tea. Visit the Peace Pagoda and Ghoom Monastery. Trek to nearby hill trails. Explore local markets for handicrafts. Darjeeling is a refreshing mountain escape.`,
},
{
    title: "Andaman Islands",
    desc: "Pristine beaches and exotic marine life in a tropical paradise.",
    travellerType: "Perfect for beach lovers, honeymooners, and adventure seekers.",
    img: "https://plus.unsplash.com/premium_photo-1661962958462-9e52fda9954d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YW5kYW1hbnxlbnwwfHwwfHx8MA%3D%3D",
    details: `Relax on the white sands of Radhanagar Beach. Dive or snorkel to witness vibrant coral reefs. Visit Cellular Jail and learn its history. Go kayaking through mangrove forests. Try water sports at Elephant Beach. Sail to Ross and Neil Islands for untouched beauty. Enjoy seafood delicacies by the ocean. The Andamans are pure tropical bliss.`,
}

];
  

  return (
    <section className="destinations" id="destinations">
      <h2 className="destinations-title">Popular Destinations</h2>
      <div className="destinations-grid">
        {destinations.map((d, i) => (
          <DestinationCard key={i} {...d} />
        ))}
        {showMore &&
          moreDestinations.map((d, i) => (
            <DestinationCard key={i + 100} {...d} />
          ))}
      </div>
      {!showMore && (
        <div className="show-more-container">
          <button
            className="show-more-button"
            onClick={() => setShowMore(true)}
          >
            Show More Destinations
          </button>
        </div>
      )}

      {/* Colours of India Section */}
      <h2 className="destinations-title mt-10">Colours of India</h2>
      <div className="destinations-grid">
        {indianDestinations.map((d, i) => (
          <DestinationCard key={i + 400} {...d} />
        ))}
        {showMoreIndia &&
          moreIndianDestinations.map((d, i) => (
            <DestinationCard key={i + 500} {...d} />
          ))}
      </div>
      {!showMoreIndia && (
        <div className="show-more-container">
          <button
            className="show-more-button"
            onClick={() => setShowMoreIndia(true)}
          >
            Show More Indian Destinations
          </button>
        </div>
      )}

      {/* Adventurous Activities */}
      <h2 className="destinations-title mt-10">Adventurous Activities</h2>
      <div className="destinations-grid">
        {activities.map((a, i) => (
          <DestinationCard key={i + 200} {...a} />
        ))}
        {showAdventures &&
          moreActivities.map((a, i) => (
            <DestinationCard key={i + 300} {...a} />
          ))}
      </div>
      {!showAdventures && (
        <div className="show-more-container">
          <button
            className="show-more-button"
            onClick={() => setShowAdventures(true)}
          >
            Show More Adventures
          </button>
        </div>
      )}

      {/* Popup Section */}
      {selected && (
        <div className="popup-overlay" onClick={() => setSelected(null)}>
          <div className="popup-card" onClick={(e) => e.stopPropagation()}>
            <span className="close-btn" onClick={() => setSelected(null)}>
              &times;
            </span>
            <h2>{selected.title}</h2>
            <img src={selected.img} alt={selected.title} />
            <p><strong>Traveler Type:</strong> {selected.travellerType}</p>
            <p>{selected.details}</p>
            <button
              className="view-more-btn"
              onClick={() => navigate(`/${selected.title.toLowerCase()}`)}
            >
              View More
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
export default Destinations;