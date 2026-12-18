import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import MenuItems from './MenuItems';
import MenuItemsOnePage from './MenuItemsOnePage';
import {
  EvergreenOffcanvasGetInTouch,
  EvergreenOffcanvasIntro,
} from './EvergreenOffcanvasSchoolInfo';
import Logo from '../../assets/img/logo/logo.svg';
import SocialIcons from '../SocialLinks/SocialIcons';
import './EvergreenHeader.css';

const HeaderFive = (props) => {
  const { headerClass, onePage, parentMenu } = props;
  const [isVisible, setIsVisible] = useState(false);
  const [isOffCanvasOpen, setIsOffCanvasOpen] = useState(false);
  const [isPopUpOpen, setIsPopUpOpen] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Sticky Header is displayed after scrolling for 400 pixels
      if (window.scrollY > 180) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <>
      <div
        className={
          isPopUpOpen ? 'search__popup search-opened' : 'search__popup'
        }
      >
        <div className="container">
          <div className="row">
            <div className="col-xxl-12">
              <div className="search__wrapper">
                <div className="search__top d-flex justify-content-between align-items-center">
                  <div className="search__logo">
                    <Link to="/">
                      <img src={Logo} alt="" />
                    </Link>
                  </div>
                  <div className="search__close">
                    <button
                      type="button"
                      className="search__close-btn search-close-btn"
                      onClick={() => setIsPopUpOpen(false)}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M17 1L1 17"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M1 1L17 17"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="search__form">
                  <form action="#">
                    <div className="search__input">
                      <input
                        className="search-input-field"
                        type="text"
                        placeholder="Type here to search..."
                      />
                      <span className="search-focus-border"></span>
                      <button type="submit">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M9.55 18.1C14.272 18.1 18.1 14.272 18.1 9.55C18.1 4.82797 14.272 1 9.55 1C4.82797 1 1 4.82797 1 9.55C1 14.272 4.82797 18.1 9.55 18.1Z"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M19.0002 19.0002L17.2002 17.2002"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <header className={`eg-header ${headerClass || ''}`}>
        {/* Top strip */}
        <div className="eg-header__top">
          <div className="container">
            <div className="eg-header__top-inner">
              <p className="eg-header__welcome d-none d-md-block">
                Welcome to Ever Green Senior Secondary School, Haldwani — A Legacy of 33+ Years
              </p>
              <div className="eg-header__top-right">
                <ul className="eg-header__quick d-none d-lg-flex">
                  <li><Link to="/e-prospectus">E-Prospectus</Link></li>
                  <li><Link to="/about-forms">Forms</Link></li>
                  <li><Link to="/mandatory-public-disclosure">Disclosure</Link></li>
                  <li><Link to="/faq">FAQ</Link></li>
                </ul>
                <SocialIcons className="eg-header__social" />
              </div>
            </div>
          </div>
        </div>

        {/* Logo + info row */}
        <div className="eg-header__middle">
          <div className="container">
            <div className="eg-header__middle-inner">
              <Link to="/" className="eg-header__logo">
                <img src={Logo} alt="Ever Green Senior Secondary School" />
              </Link>

              <div className="eg-header__info d-none d-xl-flex">
                <div className="eg-header__info-item">
                  <i className="fa-solid fa-building-columns" aria-hidden="true"></i>
                  <div>
                    <strong>Affiliation No. 3530296</strong>
                    <span>CBSE School Code: 81522</span>
                  </div>
                </div>
                <div className="eg-header__info-item">
                  <i className="fa-solid fa-phone" aria-hidden="true"></i>
                  <div>
                    <strong><a href="tel:+915946232762">05946-232762</a></strong>
                    <span>Call us to enquire more</span>
                  </div>
                </div>
                <div className="eg-header__info-item">
                  <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
                  <div>
                    <strong>Our Location</strong>
                    <span>Beriparao, Haldwani (Nainital)</span>
                  </div>
                </div>
              </div>

              <div className="eg-header__actions">
                <Link to="/student-registration" className="eg-header__admission d-none d-md-inline-flex">
                  Admission Open
                </Link>
                <button
                  className="eg-header__icon-btn d-none d-lg-inline-flex"
                  onClick={() => setIsPopUpOpen(true)}
                  aria-label="Search"
                >
                  <i className="fa-solid fa-magnifying-glass"></i>
                </button>
                <button
                  className="eg-header__icon-btn d-xl-none"
                  onClick={() => setIsOffCanvasOpen(true)}
                  aria-label="Open menu"
                >
                  <i className="fa-solid fa-bars"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Menu bar */}
        <div
          id="header-sticky"
          className={`eg-header__nav d-none d-xl-block${isVisible ? ' is-sticky' : ''}`}
        >
          <div className="container">
            <nav className="it-main-menu it-menu-content eg-header__menu">
              {!onePage ? (
                <MenuItems />
              ) : (
                <MenuItemsOnePage parentMenu={parentMenu} onePageStyle="onePage5" />
              )}
            </nav>
          </div>
        </div>
        {isVisible && <div className="eg-header__nav-spacer d-none d-xl-block" />}
      </header>

      <div className="it-offcanvas-area">
        <div className={isOffCanvasOpen ? 'itoffcanvas opened' : 'itoffcanvas'}>
          <div className="it-offcanva-bottom-shape d-none d-xxl-block"></div>
          <div className="itoffcanvas__close-btn">
            <button
              className="close-btn"
              onClick={() => setIsOffCanvasOpen(false)}
            >
              <i className="fal fa-times"></i>
            </button>
          </div>
          <div className="itoffcanvas__body">
            <div className="itoffcanvas__logo ed-header-5-logo">
              <Link to="/">
                <img src={Logo} alt="" />
              </Link>
            </div>
            <EvergreenOffcanvasIntro />
            <div className="it-menu-mobile d-xl-none">
              {!onePage ? (
                <MenuItems mobileMenu="show" />
              ) : (
                <MenuItemsOnePage
                  parentMenu={parentMenu}
                  onePageStyle="onePage5"
                  mobileMenu="show"
                />
              )}
            </div>
            <EvergreenOffcanvasGetInTouch />
          </div>
        </div>
      </div>

      {isOffCanvasOpen ? (
        <div
          className="body-overlay apply"
          onClick={() => setIsOffCanvasOpen(false)}
        ></div>
      ) : (
        <div className="body-overlay"></div>
      )}
    </>
  );
};
export default HeaderFive;
