import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumb from '../../components/Breadcrumb';
import '../about-sports/Sports.css';

// To add a photo to a card, put the file in public/beyond-academics/ and set image: '/beyond-academics/<file>'.
// Descriptions are placeholders until the school confirms the final text.
const SPORTS = [
  {
    title: 'Dance Classes',
    tag: 'Performing arts',
    icon: 'fa-solid fa-person-walking',
    color: '#ff6b3d',
    body: 'Dance classes that help students express themselves, build confidence and stay active.',
    points: ['Classical & western styles', 'Stage performances', 'Builds confidence'],
    image: '/beyond-academics/dance.jpg',
  },
  {
    title: 'Music Classes',
    tag: 'Performing arts',
    icon: 'fa-solid fa-music',
    color: '#7b5cff',
    body: 'Vocal and instrumental music classes that nurture creativity and an appreciation for music.',
    points: ['Vocal training', 'Instrument practice', 'School events & functions'],
    image: '/beyond-academics/music.jpg',
  },
  {
    title: 'Zumba Classes',
    tag: 'Fitness',
    icon: 'fa-solid fa-heart-pulse',
    color: '#22b573',
    body: 'Fun, energetic Zumba sessions that keep students fit and healthy.',
    points: ['Fitness through fun', 'Improves stamina', 'Stress relief'],
    image: '/beyond-academics/zumba.jpg',
  },
  {
    title: 'Personality Grooming',
    tag: 'Life skills',
    icon: 'fa-solid fa-user-tie',
    color: '#0e2849',
    body: 'Sessions on communication, public speaking, etiquette and confidence to prepare students for life beyond school.',
    points: ['Public speaking', 'Communication skills', 'Etiquette & confidence'],
    image: '/beyond-academics/grooming.jpg',
  },
  {
    title: 'Other Activities',
    tag: 'Co-curricular',
    icon: 'fa-solid fa-palette',
    color: '#e5483b',
    body: 'A range of co-curricular activities that support the all-round development of every student.',
    points: ['Art & craft', 'Clubs & competitions', 'All-round development'],
    image: '/beyond-academics/activities.jpg',
  },
];

const BeyondAcademicsMain = () => {
  return (
    <main>
      <Breadcrumb title="Beyond Academics" subTitle="About Us" />

      <section className="eg-sports pt-110 pb-110">
        <div className="container">
          <div className="eg-sports__intro">
            <span className="eg-sports__eyebrow">Beyond Academics</span>
            <h2 className="eg-sports__heading">
              Learning that goes <span>beyond the classroom</span>
            </h2>
            <p>
              At Ever Green, we believe every child has talents beyond books.
              Our activities help students discover their interests, express
              themselves and grow into confident, well-rounded individuals.
            </p>
          </div>

          <div className="eg-sports__grid">
            {SPORTS.map((s) => (
              <article
                key={s.title}
                className="eg-sport-card"
                style={{ '--sport-color': s.color }}
              >
                {s.image ? (
                  <div className="eg-sport-card__media">
                    <img src={s.image} alt={s.title} loading="lazy" />
                  </div>
                ) : (
                  <div className="eg-sport-card__banner">
                    <i className={s.icon} aria-hidden="true"></i>
                  </div>
                )}
                <div className="eg-sport-card__body">
                  <div className="eg-sport-card__icon">
                    <i className={s.icon} aria-hidden="true"></i>
                  </div>
                  <span className="eg-sport-card__tag">{s.tag}</span>
                  <h3 className="eg-sport-card__title">{s.title}</h3>
                  <p className="eg-sport-card__text">{s.body}</p>
                  <ul className="eg-sport-card__points">
                    {s.points.map((p) => (
                      <li key={p}>
                        <i className="fa-solid fa-check" aria-hidden="true"></i>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div
            className="eg-sports__cta"
            style={{ backgroundImage: 'linear-gradient(90deg, rgba(14,40,73,0.96) 40%, rgba(14,40,73,0.7)), url(/beyond-academics/certificates.jpg)' }}
          >
            <div>
              <h3>Want your child to join an activity?</h3>
              <p>Contact the school office to know about timings and coaching.</p>
            </div>
            <Link className="ed-btn-square orange" to="/contact">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default BeyondAcademicsMain;
