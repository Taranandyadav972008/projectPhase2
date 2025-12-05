import React from 'react';
import './Culture.css';

const Culture = () => {
  const culturalAspects = [
    {
      id: 1,
      title: 'Religions',
      description: 'Nepal is a secular country with Hinduism and Buddhism as the main religions, coexisting peacefully for centuries.'
    },
    {
      id: 2,
      title: 'Festivals',
      description: 'Dashain, Tihar, Holi, Buddha Jayanti, and many more colorful festivals are celebrated throughout the year.'
    },
    {
      id: 3,
      title: 'Cuisine',
      description: 'Dal Bhat (lentil soup with rice), momo (dumplings), and Newari cuisine offer unique culinary experiences.'
    },
    {
      id: 4,
      title: 'Architecture',
      description: 'Pagoda-style temples, intricate wood carvings, and ancient palace squares showcase Nepal\'s architectural heritage.'
    }
  ];

  const festivals = [
    {
      id: 1,
      title: 'Dashain',
      description: 'The longest and most auspicious festival in the Nepalese annual calendar, celebrated by Nepalese of all caste and creed.'
    },
    {
      id: 2,
      title: 'Tihar',
      description: 'Also known as Deepawali, the festival of lights, where crows, dogs, cows, and oxen are worshipped along with Laxmi, the goddess of wealth.'
    },
    {
      id: 3,
      title: 'Holi',
      description: 'The festival of colors, celebrating the victory of good over evil and the arrival of spring.'
    }
  ];

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Nepali Culture & Traditions</h1>
          <p>A diverse tapestry of ethnicities, religions, and customs</p>
        </div>
      </section>

      <section className="culture-intro section-padding">
        <div className="container">
          <p className="text-center">
            Nepal is a multicultural and multiethnic country with a rich cultural heritage. 
            The culture of Nepal encompasses the various cultures belonging to the 125 distinct 
            ethnic groups present in Nepal.
          </p>
        </div>
      </section>

      <section className="cultural-aspects section-padding">
        <div className="container">
          <h2 className="text-center">Cultural Highlights</h2>
          <div className="aspects-grid">
            {culturalAspects.map((aspect) => (
              <div key={aspect.id} className="aspect card">
                <h3>{aspect.title}</h3>
                <p>{aspect.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="festivals section-padding">
        <div className="container">
          <h2 className="text-center">Major Festivals</h2>
          <div className="festival-cards">
            {festivals.map((festival) => (
              <div key={festival.id} className="festival-card card">
                <h3>{festival.title}</h3>
                <p>{festival.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Culture;