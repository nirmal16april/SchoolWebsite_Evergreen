import React from 'react';
import Footer from '../../components/Footer';
import HeaderFive from '../../components/Header/HeaderFive';
import BeyondAcademicsMain from './BeyondAcademicsMain';

const AboutBeyondAcademics = () => {
  return (
    <>
      <HeaderFive />
      <BeyondAcademicsMain />
      <Footer
        footerClass="it-footer-area it-footer-bg ed-footer-style-2 black-bg pt-120 pb-70"
        copyrightTextClass="it-copyright-text style-3 text-center"
      />
    </>
  );
};

export default AboutBeyondAcademics;
