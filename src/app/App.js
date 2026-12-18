import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import 'animate.css/animate.min.css';
import { WOW } from 'wowjs';

import Preloader from '../components/Preloader';
import ScrollToTop from '../components/ScrollToTop';
import LoadTop from '../components/ScrollToTop/LoadTop';

import {
  About,
  AboutAimsObjectives,
  AboutFacilities,
  AboutSports,
  AboutBeyondAcademics,
  AboutForms,
  AboutSchoolCurriculum,
  AboutSociety,
  Blog,
  BlogDetails,
  BlogSidebar,
  BlogTwo,
  Cart,
  Chairman,
  Checkout,
  Contact,
  CourseDetails,
  CourseOne,
  CourseTwo,
  Error,
  Event,
  EventDetails,
  EProspectus,
  Faq,
  FeeStructure,
  BookList,
  Founder,
  HomeFive,
  HomeFiveOnePage,
  HomeFour,
  HomeFourOnePage,
  HomeOnePage,
  HomeThree,
  HomeThreeOnePage,
  HomeTwo,
  HomeTwoOnePage,
  InstructorRegistration,
  MandatoryPublicDisclosure,
  ManagingDirectorMessage,
  Price,
  PrincipalMessage,
  RulesAdmission,
  RulesDiscipline,
  RulesFees,
  RulesUniform,
  RulesWithdrawal,
  Service,
  ServiceDetails,
  ServiceThree,
  ServiceTwo,
  Shop,
  ShopDetails,
  SignIn,
  SignUp,
  Smc,
  SchoolCabinet,
  StudentRegistration,
  Teacher,
  TeacherDetails,
  Testimonial,
  ToppersClassX,
  ToppersClassXII,
  VicePrincipalMessage,
  Gallery,
  GalleryDetails,
  Calendar,
} from '../pages';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  //preloader
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  }, []);

  //Initialize wow
  useEffect(() => {
    new WOW({ live: false, animateClass: 'animate__animated' }).init();
  }, [location]);

  return (
    <div className="App">
      {isLoading && <Preloader />}
      <ScrollToTop />
      <LoadTop />
      <Routes>
        <Route path="/" element={<HomeFive />} />
        <Route path="/home-one-page" element={<HomeOnePage />} />
        <Route path="/home-2" element={<HomeTwo />} />
        <Route path="/home-2-one-page" element={<HomeTwoOnePage />} />
        <Route path="/home-3" element={<HomeThree />} />
        <Route path="/home-3-one-page" element={<HomeThreeOnePage />} />
        <Route path="/home-4" element={<HomeFour />} />
        <Route path="/home-4-one-page" element={<HomeFourOnePage />} />
        <Route path="/home-5" element={<HomeFive />} />
        <Route path="/home-5-one-page" element={<HomeFiveOnePage />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/about-society" element={<AboutSociety />} />
        <Route path="/about-aims-objectives" element={<AboutAimsObjectives />} />
        <Route
          path="/about-school-curriculum"
          element={<AboutSchoolCurriculum />}
        />
        <Route path="/about-facilities" element={<AboutFacilities />} />
        <Route path="/sports-facilities" element={<AboutSports />} />
        <Route path="/beyond-academics" element={<AboutBeyondAcademics />} />
        <Route path="/about-forms" element={<AboutForms />} />
        <Route
          path="/mandatory-public-disclosure"
          element={<MandatoryPublicDisclosure />}
        />
        <Route path="/e-prospectus" element={<EProspectus />} />
        <Route path="/smc" element={<Smc />} />
        <Route path="/school-cabinet" element={<SchoolCabinet />} />
        <Route path="/rules-discipline" element={<RulesDiscipline />} />
        <Route path="/rules-admission" element={<RulesAdmission />} />
        <Route path="/rules-withdrawal" element={<RulesWithdrawal />} />
        <Route path="/rules-uniform" element={<RulesUniform />} />
        <Route path="/rules-fees" element={<RulesFees />} />
        <Route path="/toppers-class-x" element={<ToppersClassX />} />
        <Route path="/toppers-class-xii" element={<ToppersClassXII />} />
        <Route path="/our-founder" element={<Founder />} />
        <Route path="/chairmans-message" element={<Chairman />} />
        <Route
          path="/managing-directors-message"
          element={<ManagingDirectorMessage />}
        />
        <Route path="/principals-message" element={<PrincipalMessage />} />
        <Route
          path="/vice-principals-message"
          element={<VicePrincipalMessage />}
        />
        <Route path="/course-1" element={<CourseOne />} />
        <Route path="/course-2" element={<CourseTwo />} />
        <Route path="/course-details" element={<CourseDetails />} />
        <Route path="/event" element={<Event />} />
        <Route path="/event-details" element={<EventDetails />} />
        <Route path="/teacher" element={<Teacher />} />
        <Route path="/teacher-details" element={<TeacherDetails />} />
        <Route
          path="/instructor-registration"
          element={<InstructorRegistration />}
        />
        <Route path="/services-1" element={<Service />} />
        <Route path="/services-2" element={<ServiceTwo />} />
        <Route path="/services-3" element={<ServiceThree />} />
        <Route path="/service-details" element={<ServiceDetails />} />
        <Route path="/student-registration" element={<StudentRegistration />} />
        <Route path="/testimonial" element={<Testimonial />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/fee-structure" element={<FeeStructure />} />
        <Route path="/book-list" element={<BookList />} />
        <Route path="/price" element={<Price />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop-details" element={<ShopDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/blog-1" element={<Blog />} />
        <Route path="/blog-2" element={<BlogTwo />} />
        <Route path="/blog-sidebar" element={<BlogSidebar />} />
        <Route path="/blog-details" element={<BlogDetails />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/gallery/:albumId" element={<GalleryDetails />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="*" element={<Error />} />
      </Routes>
    </div>
  );
}

export default App;
