import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import Breadcrumb from '../../components/Breadcrumb';
import './StudentRegistration.css';

const CLASSES = [
  'Nursery',
  'LKG',
  'UKG',
  'Class I',
  'Class II',
  'Class III',
  'Class IV',
  'Class V',
  'Class VI',
  'Class VII',
  'Class VIII',
  'Class IX',
  'Class X',
  'Class XI (Science)',
  'Class XI (Commerce)',
  'Class XI (Arts)',
  'Class XII',
];

const EMAILJS_SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

const initialValues = {
  student_name: '',
  dob: '',
  gender: '',
  class_applying: '',
  previous_school: '',
  parent_name: '',
  phone: '',
  email: '',
  address: '',
  message: '',
};

const validate = (v) => {
  const errors = {};
  if (!v.student_name.trim()) errors.student_name = "Please enter the student's name.";
  if (!v.dob) errors.dob = 'Please select the date of birth.';
  if (!v.gender) errors.gender = 'Please select gender.';
  if (!v.class_applying) errors.class_applying = 'Please select a class.';
  if (!v.parent_name.trim()) errors.parent_name = "Please enter the parent's name.";
  if (!/^[6-9]\d{9}$/.test(v.phone.replace(/\D/g, '').slice(-10)))
    errors.phone = 'Please enter a valid 10-digit mobile number.';
  if (v.email && !/^\S+@\S+\.\S+$/.test(v.email))
    errors.email = 'Please enter a valid email address.';
  if (!v.address.trim()) errors.address = 'Please enter your address.';
  return errors;
};

const Field = ({ label, name, required, error, children, full }) => (
  <div className={`eg-reg-field${full ? ' eg-reg-field--full' : ''}`}>
    <label htmlFor={name}>
      {label}
      {required && <span className="eg-reg-req"> *</span>}
    </label>
    {children}
    {error && <small className="eg-reg-error">{error}</small>}
  </div>
);

const StudentRegistrationMain = () => {
  const formRef = useRef();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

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

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setStatus('error');
      return;
    }

    setStatus('sending');
    emailjs
      .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, {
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

  const input = (name, props = {}) => (
    <input
      id={name}
      name={name}
      value={values[name]}
      onChange={onChange}
      className={errors[name] ? 'is-invalid' : ''}
      {...props}
    />
  );

  return (
    <main>
      <Breadcrumb title="Student Registration" subTitle="Admissions" />

      <div className="eg-reg-area pt-120 pb-120">
        <div className="container">
          <div className="eg-reg-card">
            <div className="eg-reg-head">
              <span className="eg-reg-badge">Session 2026-27</span>
              <h2 className="eg-reg-title">Admission Registration Form</h2>
              <p>
                Fill in the details below and our admissions office will contact
                you. Fields marked <span className="eg-reg-req">*</span> are
                required.
              </p>
            </div>

            {status === 'success' ? (
              <div className="eg-reg-success" role="status">
                <i className="fa-solid fa-circle-check"></i>
                <h4>Thank you! Your registration has been submitted.</h4>
                <p>
                  Our admissions team will contact you shortly. For queries,
                  call <a href="tel:+915946232762">05946-232762</a> or{' '}
                  <a href="tel:+919997182574">+91-9997182574</a>.
                </p>
                <button
                  type="button"
                  className="ed-btn-square orange"
                  onClick={() => setStatus('idle')}
                >
                  Submit another
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} noValidate>
                <h4 className="eg-reg-section">Student Details</h4>
                <div className="eg-reg-grid">
                  <Field label="Student's Full Name" name="student_name" required error={errors.student_name}>
                    {input('student_name', { type: 'text', placeholder: 'Enter full name' })}
                  </Field>
                  <Field label="Date of Birth" name="dob" required error={errors.dob}>
                    {input('dob', { type: 'date' })}
                  </Field>
                  <Field label="Gender" name="gender" required error={errors.gender}>
                    <select id="gender" name="gender" value={values.gender} onChange={onChange} className={errors.gender ? 'is-invalid' : ''}>
                      <option value="">Select gender</option>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </Field>
                  <Field label="Class Applying For" name="class_applying" required error={errors.class_applying}>
                    <select id="class_applying" name="class_applying" value={values.class_applying} onChange={onChange} className={errors.class_applying ? 'is-invalid' : ''}>
                      <option value="">Select class</option>
                      {CLASSES.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Previous School (if any)" name="previous_school" full>
                    {input('previous_school', { type: 'text', placeholder: 'Name of previous school' })}
                  </Field>
                </div>

                <h4 className="eg-reg-section">Parent / Guardian Details</h4>
                <div className="eg-reg-grid">
                  <Field label="Parent / Guardian Name" name="parent_name" required error={errors.parent_name}>
                    {input('parent_name', { type: 'text', placeholder: 'Enter name' })}
                  </Field>
                  <Field label="Mobile Number" name="phone" required error={errors.phone}>
                    {input('phone', { type: 'tel', placeholder: '10-digit mobile number', maxLength: 13 })}
                  </Field>
                  <Field label="Email" name="email" error={errors.email}>
                    {input('email', { type: 'email', placeholder: 'example@email.com' })}
                  </Field>
                  <Field label="Address" name="address" required error={errors.address}>
                    {input('address', { type: 'text', placeholder: 'Village / Town, City' })}
                  </Field>
                  <Field label="Message / Query" name="message" full>
                    <textarea id="message" name="message" rows="4" value={values.message} onChange={onChange} placeholder="Anything you would like us to know" />
                  </Field>
                </div>

                {status === 'error' && (
                  <div className="eg-reg-alert" role="alert">
                    Sorry, we couldn't submit the form right now. Please call
                    us at <a href="tel:+915946232762">05946-232762</a> or{' '}
                    <a href="tel:+919997182574">+91-9997182574</a>.
                  </div>
                )}

                <div className="eg-reg-actions">
                  <button className="ed-btn-square orange" type="submit" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Submitting...' : 'Submit Registration'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};
export default StudentRegistrationMain;
