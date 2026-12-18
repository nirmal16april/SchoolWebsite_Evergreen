import React from 'react';
import Breadcrumb from '../../components/Breadcrumb';
import AboutFacilitiesSection from '../about/AboutFacilitiesSection';

// TODO: add photos (public/beyond-academics/...) and confirm descriptions with the school.
const ACTIVITIES = [
  {
    title: 'Dance Classes',
    body: 'Dance classes that help students express themselves, build confidence and stay active.',
    images: [],
  },
  {
    title: 'Music Classes',
    body: 'Vocal and instrumental music classes that nurture creativity and an appreciation for music.',
    images: [],
  },
  {
    title: 'Zumba Classes',
    body: 'Fun, energetic Zumba sessions that keep students fit and healthy.',
    images: [],
  },
  {
    title: 'Personality Grooming',
    body: 'Sessions on communication, public speaking, etiquette and confidence to prepare students for life beyond school.',
    images: [],
  },
  {
    title: 'Other Activities',
    body: 'A range of co-curricular activities that support the all-round development of every student.',
    images: [],
  },
];

const BeyondAcademicsMain = () => {
  return (
    <main>
      <Breadcrumb title="Beyond Academics" subTitle="About Us" />
      <AboutFacilitiesSection items={ACTIVITIES} />
    </main>
  );
};

export default BeyondAcademicsMain;
