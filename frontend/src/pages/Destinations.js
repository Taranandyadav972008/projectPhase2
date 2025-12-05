import React from 'react';
import './Destinations.css';

const destinations = [
  {
    id: 1,
    title: 'Kathmandu Valley',
    description: 'The cultural heart of Nepal, home to ancient temples, palaces, and vibrant markets. Explore UNESCO World Heritage Sites like Durbar Square, Swayambhunath Stupa, and Pashupatinath Temple.',
    image: 'https://lh3.googleusercontent.com/gps-cs-s/AC9h4npcNT91cTCVrINGfipPl2o8MVuY6VryNOWBF-ChTslPDtNnZqZ2YVQUllUSDbRLhoR489Y0jpEUUIJPkhZ_KfbVJVVKvO3TGR2y58uNxG5b5GCB0iU6eHGdqzmPXgqzHYsLwS9X=s1360-w1360-h1020-rw',
    highlights: ['Durbar Square', 'Swayambhunath (Monkey Temple)', 'Pashupatinath Temple', 'Boudhanath Stupa'],
    reverse: false
  },
  {
    id: 2,
    title: 'Pokhara',
    description: "Nepal's adventure capital, nestled beside Phewa Lake with stunning views of the Annapurna mountain range. A gateway to some of the world's best trekking routes.",
    image: 'https://media.istockphoto.com/id/2151905940/fi/valokuva/phewa-taal-it-pokhara-nepal.jpg?s=2048x2048&w=is&k=20&c=RZ8YoBxnZaJR0kE1znQGqh5QEgGfV8IUkSfUUhHTdfI=',
    highlights: ['Phewa Lake', 'World Peace Pagoda', 'Davis Falls', 'Sarangkot Sunrise View'],
    reverse: true
  },
  {
    id: 3,
    title: 'Chitwan National Park',
    description: 'A UNESCO World Heritage Site and one of Asia\'s best wildlife-viewing destinations. Home to Bengal tigers, one-horned rhinoceroses, and hundreds of bird species.',
    image: 'https://media.istockphoto.com/id/517194354/fi/valokuva/villi-maisema-aasian-sarvikuonoilla.jpg?s=2048x2048&w=is&k=20&c=re7Ln1HFLP3cZnMKTcCLIjA1jG3zJ6Rn4WNOETFymeg=',
    highlights: ['Jungle Safari', 'Elephant Breeding Center', 'Tharu Cultural Museum', 'Canoe Ride'],
    reverse: false
  }
];

const Destinations = () => {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Popular Destinations in Nepal</h1>
          <p>From ancient cities to natural wonders</p>
        </div>
      </section>

      <section className="destinations section-padding">
        <div className="container">
          {destinations.map((destination) => (
            <div 
              key={destination.id} 
              className={`destination-card ${destination.reverse ? 'reverse' : ''}`}
            >
              <div className="destination-image">
                <img src={destination.image} alt={destination.title} />
              </div>
              <div className="destination-info">
                <h2>{destination.title}</h2>
                <p>{destination.description}</p>
                <ul>
                  {destination.highlights.map((highlight, index) => (
                    <li key={index}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Destinations;