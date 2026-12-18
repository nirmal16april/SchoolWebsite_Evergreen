import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumb from '../../components/Breadcrumb';
import './Sports.css';

// To add a photo to a card, put the file in public/sports/ and set image: '/sports/<file>'.
// Descriptions are placeholders until the school confirms the final text.
const SPORTS = [
  {
    title: 'Infinix Sports Arena',
    tag: 'Multi-sport arena',
    icon: 'fa-solid fa-trophy',
    color: '#ff6b3d',
    body: 'A dedicated sports arena on campus where students train and play under the guidance of experienced coaches.',
    points: ['Spacious playing area', 'Trained coaches', 'Regular practice sessions'],
    image: '/sports/arena.jpg',
  },
  {
    title: 'Apex Shooters',
    tag: 'Shooting sport',
    icon: 'fa-solid fa-crosshairs',
    color: '#0e2849',
    body: 'Shooting sport training that builds focus, discipline and precision in a safe, supervised environment.',
    points: ['Builds concentration', 'Safety-first training', 'Competition preparation'],
    image: '/sports/shooting.jpg',
  },
  {
    title: 'Football Club',
    tag: 'Team sport',
    icon: 'fa-solid fa-futbol',
    color: '#22b573',
    body: 'Regular football coaching and practice sessions that develop fitness, teamwork and sportsmanship.',
    points: ['Skill & fitness drills', 'Inter-school matches', 'Teamwork & leadership'],
    image: '/sports/football.jpg',
  },
  {
    title: 'Boxing',
    tag: 'Combat sport',
    icon: 'fa-solid fa-hand-fist',
    color: '#e5483b',
    body: 'Boxing training that builds strength, stamina, self-confidence and self-defence skills.',
    points: ['Strength & stamina', 'Self-defence skills', 'Disciplined training'],
    image: '/sports/boxing.jpg',
  },
  {
    title: 'Cricket',
    tag: 'Team sport',
    icon: 'fa-solid fa-baseball-bat-ball',
    color: '#7b5cff',
    body: 'Cricket coaching and matches that help students sharpen their skills and enjoy the spirit of the game.',
    points: ['Batting & bowling coaching', 'Practice nets', 'Tournaments & matches'],
    image: '/sports/cricket.jpg',
  },
];

const SportsMain = () => {
  return (
    <main>
      <Breadcrumb title="Sports Facilities" subTitle="About Us" />

      <section className="eg-sports pt-110 pb-110">
        <div className="container">
          <div className="eg-sports__intro">
            <span className="eg-sports__eyebrow">Sports at Ever Green</span>
            <h2 className="eg-sports__heading">
              Building <span>champions</span> on and off the field
            </h2>
            <p>
              Sports are an essential part of life at Ever Green. Our facilities
              and coaching help every student build fitness, discipline,
              teamwork and the confidence to compete.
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
            style={{ backgroundImage: 'linear-gradient(90deg, rgba(14,40,73,0.96) 40%, rgba(14,40,73,0.7)), url(/sports/trophies.jpg)' }}
          >
            <div>
              <h3>Want your child to join a sport?</h3>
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

export default SportsMain;
