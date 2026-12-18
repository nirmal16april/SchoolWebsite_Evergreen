import React from 'react';
import Breadcrumb from '../../components/Breadcrumb';
import AboutFacilitiesSection from '../about/AboutFacilitiesSection';

// TODO: add photos (public/sports/...) and confirm descriptions with the school.
const SPORTS = [
  {
    title: 'Infinix Sports Arena',
    body: 'A dedicated sports arena on campus where students train and play under the guidance of experienced coaches.',
    images: [],
  },
  {
    title: 'Apex Shooters',
    body: 'Shooting sport training that builds focus, discipline and precision in a safe, supervised environment.',
    images: [],
  },
  {
    title: 'Football Club',
    body: 'Regular football coaching and practice sessions that develop fitness, teamwork and sportsmanship.',
    images: [],
  },
  {
    title: 'Boxing',
    body: 'Boxing training that builds strength, stamina, self-confidence and self-defence skills.',
    images: [],
  },
  {
    title: 'Cricket',
    body: 'Cricket coaching and matches that help students sharpen their skills and enjoy the spirit of the game.',
    images: [],
  },
];

const SportsMain = () => {
  return (
    <main>
      <Breadcrumb title="Sports Facilities" subTitle="About Us" />
      <AboutFacilitiesSection items={SPORTS} />
    </main>
  );
};

export default SportsMain;
