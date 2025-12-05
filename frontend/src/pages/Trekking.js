import React from 'react';
import './Trekking.css';

const Trekking = () => {
  const popularTreks = [
    {
      id: 1,
      title: 'Everest Base Camp Trek',
      duration: '12-14 days',
      difficulty: 'Moderate to Challenging',
      description: 'Follow the path to the world\'s highest mountain, experiencing Sherpa culture and breathtaking Himalayan views.'
    },
    {
      id: 2,
      title: 'Annapurna Circuit',
      duration: '15-20 days',
      difficulty: 'Moderate',
      description: 'One of the world\'s classic treks, circling the Annapurna Massif through diverse landscapes and cultures.'
    },
    {
      id: 3,
      title: 'Langtang Valley Trek',
      duration: '7-10 days',
      difficulty: 'Moderate',
      description: 'Closer to Kathmandu, this trek offers stunning valley scenery and insights into Tamang culture.'
    }
  ];

  const trekkingTips = [
    {
      id: 1,
      title: 'Best Seasons',
      description: 'Spring (March-May) and Autumn (September-November) offer the best weather for trekking.'
    },
    {
      id: 2,
      title: 'Permits',
      description: 'Most trekking areas require TIMS (Trekkers\' Information Management System) and conservation area permits.'
    },
    {
      id: 3,
      title: 'Altitude Sickness',
      description: 'Acclimatize properly, ascend slowly, and know the symptoms of AMS (Acute Mountain Sickness).'
    },
    {
      id: 4,
      title: 'Equipment',
      description: 'Proper hiking boots, warm clothing, and a good backpack are essential for a comfortable trek.'
    }
  ];

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Trekking in Nepal</h1>
          <p>World-class hiking adventures in the Himalayas</p>
        </div>
      </section>

      <section className="trekking-intro section-padding">
        <div className="container">
          <p className="text-center">
            Nepal is a trekker's paradise with some of the most spectacular mountain scenery 
            in the world. From easy walks to challenging expeditions, there's a trail for every 
            level of adventurer.
          </p>
        </div>
      </section>

      <section className="popular-treks section-padding">
        <div className="container">
          <h2 className="text-center">Popular Trekking Routes</h2>
          <div className="trek-cards">
            {popularTreks.map((trek) => (
              <div key={trek.id} className="trek-card card">
                <h3>{trek.title}</h3>
                <p><strong>Duration:</strong> {trek.duration}</p>
                <p><strong>Difficulty:</strong> {trek.difficulty}</p>
                <p>{trek.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="trekking-tips section-padding">
        <div className="container">
          <h2 className="text-center">Trekking Tips</h2>
          <div className="tips-list">
            {trekkingTips.map((tip) => (
              <div key={tip.id} className="tip card">
                <h3>{tip.title}</h3>
                <p>{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Trekking;