import React, { useRef, useState } from 'react';
import Breadcrumb from '../../components/Breadcrumb';
import SocialIcons from '../../components/SocialLinks/SocialIcons';
import emailjs from '@emailjs/browser';

import shapeImg from '../../assets/img/contact/shape-2-1.png';
import '../student/StudentRegistration.css';

const MAP_EMBED_SRC =
  'https://www.google.com/maps?cid=18409507374368258856&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAIYASAA&hl=en&gl=IN&source=embed&output=embed';

const MAP_LINK =
  'https://www.google.com/maps?cid=18409507374368258856&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAIYASAA&hl=en&gl=IN&source=embed';

const SUBJECTS = ['Admission', 'Fee', 'Transport', 'Academics', 'Other'];
const EMAILJS_SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const EMAILJS_CONTACT_TEMPLATE_ID =
  process.env.REACT_APP_EMAILJS_CONTACT_TEMPLATE_ID ||
  process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

const initialValues = { name: '', email: '', phone: '', subject: '', message: '' };

const validate = (v) => {
  const errors = {};
  if (!v.name.trim()) errors.name = 'Please enter your name.';
  if (!/^\S+@\S+\.\S+$/.test(v.email)) errors.email = 'Please enter a valid email address.';
  if (!/^[6-9]\d{9}$/.test(v.phone.replace(/\D/g, '').slice(-10)))
    errors.phone = 'Please enter a valid 10-digit mobile number.';
  if (!v.subject) errors.subject = 'Please select a subject.';
  if (!v.message.trim()) errors.message = 'Please write your query.';
  return errors;
};

const ContactMain = () => {
  const formRef = useRef();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    if (!EMAILJS_SERVICE_ID || !EMAILJS_CONTACT_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setStatus('error');
      return;
    }
    setStatus('sending');
    emailjs
      .sendForm(EMAILJS_SERVICE_ID, EMAILJS_CONTACT_TEMPLATE_ID, formRef.current, {
        publicKey: EMAILJS_PUBLIC_KEY,
      })
      .then(
        () => {
          setStatus('success');
          setValues(initialValues);
        },
        () => setStatus('error')
      );
  };

  const cls = (name) => (errors[name] ? 'is-invalid' : '');

  return (
    <main>
      <Breadcrumb title="Contact Us" />

      <div className="it-contact__area evergreen-contact pt-120 pb-120">
        <div className="container">
          <div className="it-contact__wrap fix z-index-3 p-relative">
            <div className="it-contact__shape-1 d-none d-xl-block">
              <img src={shapeImg} alt="" />
            </div>

            <div className="row justify-content-center mb-45">
              <div className="col-xl-10 text-center">
                <span className="evergreen-contact__eyebrow">
                  Evergreen Help Desk
                </span>
                <h4 className="it-contact__title pb-15">
                  Contact Ever Green Senior Secondary School
                </h4>
                <p className="evergreen-contact__intro-lead mb-0">
                  Reach our school office for admissions, transport, fee details,
                  and general academic support. We are happy to help parents and
                  students.
                </p>
              </div>
            </div>

            <div className="row justify-content-center mb-45">
              <div className="col-xl-10 col-lg-11">
                <div className="eg-reg-card">
                  <div className="eg-reg-head">
                    <span className="eg-reg-badge">We're here to help</span>
                    <h2 className="eg-reg-title">Send us a message</h2>
                    <p>
                      Share your query and our school office will get back to you
                      soon. Fields marked <span className="eg-reg-req">*</span>{' '}
                      are required.
                    </p>
                  </div>

                  {status === 'success' ? (
                    <div className="eg-reg-success" role="status">
                      <i className="fa-solid fa-circle-check"></i>
                      <h4>Thank you! Your message has been sent.</h4>
                      <p>We will get back to you as soon as possible.</p>
                      <button type="button" className="ed-btn-square orange" onClick={() => setStatus('idle')}>
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form ref={formRef} onSubmit={handleSubmit} noValidate>
                      <div className="eg-reg-grid">
                        <div className="eg-reg-field">
                          <label htmlFor="c-name">Name<span className="eg-reg-req"> *</span></label>
                          <input id="c-name" name="name" type="text" placeholder="Student / Parent name" value={values.name} onChange={onChange} className={cls('name')} />
                          {errors.name && <small className="eg-reg-error">{errors.name}</small>}
                        </div>
                        <div className="eg-reg-field">
                          <label htmlFor="c-email">Email Address<span className="eg-reg-req"> *</span></label>
                          <input id="c-email" name="email" type="email" placeholder="example@email.com" value={values.email} onChange={onChange} className={cls('email')} />
                          {errors.email && <small className="eg-reg-error">{errors.email}</small>}
                        </div>
                        <div className="eg-reg-field">
                          <label htmlFor="c-phone">Mobile Number<span className="eg-reg-req"> *</span></label>
                          <input id="c-phone" name="phone" type="tel" maxLength={13} placeholder="10-digit mobile number" value={values.phone} onChange={onChange} className={cls('phone')} />
                          {errors.phone && <small className="eg-reg-error">{errors.phone}</small>}
                        </div>
                        <div className="eg-reg-field">
                          <label htmlFor="c-subject">Subject<span className="eg-reg-req"> *</span></label>
                          <select id="c-subject" name="subject" value={values.subject} onChange={onChange} className={cls('subject')}>
                            <option value="">Select a subject</option>
                            {SUBJECTS.map((sub) => (
                              <option key={sub}>{sub}</option>
                            ))}
                          </select>
                          {errors.subject && <small className="eg-reg-error">{errors.subject}</small>}
                        </div>
                        <div className="eg-reg-field eg-reg-field--full">
                          <label htmlFor="c-message">Message<span className="eg-reg-req"> *</span></label>
                          <textarea id="c-message" name="message" rows="5" placeholder="Write your query here" value={values.message} onChange={onChange} className={cls('message')} />
                          {errors.message && <small className="eg-reg-error">{errors.message}</small>}
                        </div>
                      </div>

                      {status === 'error' && (
                        <div className="eg-reg-alert" role="alert">
                          Sorry, we couldn't send your message right now. Please call
                          us at <a href="tel:+915946232762">05946-232762</a> or{' '}
                          <a href="tel:+919997182574">+91-9997182574</a>.
                        </div>
                      )}

                      <div className="eg-reg-actions">
                        <button className="ed-btn-square orange" type="submit" disabled={status === 'sending'}>
                          {status === 'sending' ? 'Sending...' : 'Send Message'}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>

            <div className="row g-4 justify-content-center mb-40">
              <div className="col-lg-5">
                <div className="evergreen-contact__panel-title">
                  <i className="fa-solid fa-address-card" aria-hidden="true" />
                  School details
                </div>
                <div className="it-contact__content evergreen-contact__info-card">
                  <ul>
                    <li>
                      <div className="it-contact__list d-flex align-items-start">
                        <div className="it-contact__icon">
                          <span>
                            <i className="fa-solid fa-location-dot" />
                          </span>
                        </div>
                        <div className="it-contact__text">
                          <span>Campus Address</span>
                          <a
                            target="_blank"
                            rel="noopener noreferrer"
                            href={MAP_LINK}
                          >
                            Sri Ganga Vihar Colony, Beri Parao, <br />
                            P.O. Motahaldu, Haldwani, Nainital, Uttarakhand
                            263139
                          </a>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="it-contact__list d-flex align-items-start">
                        <div className="it-contact__icon">
                          <span>
                            <i className="fa-solid fa-clock" />
                          </span>
                        </div>
                        <div className="it-contact__text">
                          <span>Office Hours</span>
                          <span>Mon - Sat: 8:30 AM to 3:30 PM</span>
                          <span>
                            Office support available during school hours
                          </span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="it-contact__list d-flex align-items-start">
                        <div className="it-contact__icon">
                          <span>
                            <i className="fa-solid fa-phone phone" />
                          </span>
                        </div>
                        <div className="it-contact__text">
                          <span>Phone &amp; Email</span>
                          <a href="tel:+915946232762">Office: 05946-232762</a>
                          <a href="tel:+918057420801">Reception: +91 80574 20801</a>
                          <a href="tel:+918958851161">Principal: +91 89588 51161</a>
                          <a href="tel:+919997182574">Managing Director: +91 99971 82574</a>
                          <a href="mailto:evergreenpublicschool42@yahoo.in">
                            evergreenpublicschool42@yahoo.in
                          </a>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="evergreen-contact__panel-title">
                  <i className="fa-solid fa-map-location-dot" aria-hidden="true" />
                  Find us on the map
                </div>
                <div className="it-contact-map-box evergreen-contact__map-card">
                  <iframe
                    title="Ever Green School Location Map"
                    src={MAP_EMBED_SRC}
                    className="evergreen-contact__map-frame"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>

            <div className="row justify-content-center">
              <div className="col-xl-10">
                <div className="it-contact__bottom-box d-flex flex-wrap align-items-center justify-content-between gap-3">
                  <div className="it-contact__scrool smooth">
                    <a href="mailto:evergreenpublicschool42@yahoo.in">
                      <i className="fa-solid fa-envelope" /> Email School Office
                    </a>
                  </div>
                  <SocialIcons />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ContactMain;
