import React from 'react';
import { HiOutlineMail, HiOutlinePhone } from 'react-icons/hi';
import { AppWrap, MotionWrap } from '../../wrapper';
import Reveal from '../../components/Reveal';
import './Footer.scss';

// Contact uses the visitor's email or phone app; no message is sent by this site.
const Footer = () => {
  const composeEmail = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Portfolio inquiry from ${data.get('name')}`;
    const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`;
    window.location.href = `mailto:contact@arnobmahmud.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <>
      <Reveal><h2 className="head-text">Take a coffee &amp; <span>chat</span> with me</h2></Reveal>
      <Reveal index={1}><p className="contact-intro p-text">Have an idea or a question? Let’s start a conversation.</p></Reveal>
      <div className="contact-links">
        <Reveal index={2} direction="left" className="contact-card">
          <HiOutlineMail aria-hidden="true" />
          <div><span>Email</span><a href="mailto:contact@arnobmahmud.com">contact@arnobmahmud.com</a></div>
        </Reveal>
        <Reveal index={3} direction="right" className="contact-card">
          <HiOutlinePhone aria-hidden="true" />
          <div><span>Phone</span><a href="tel:+11234567890">+1 (123) 456-7890</a></div>
        </Reveal>
      </div>
      <Reveal index={4} className="contact-form-wrap">
        <form className="contact-form" onSubmit={composeEmail}>
          <label htmlFor="contact-name">Name<input id="contact-name" name="name" autoComplete="name" maxLength={100} required /></label>
          <label htmlFor="contact-email">Email<input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required /></label>
          <label htmlFor="contact-message">Message<textarea id="contact-message" name="message" rows={5} maxLength={2000} required /></label>
          <button className="contact-action" type="submit">Open email draft <span aria-hidden="true">↗</span></button>
          <p className="p-text">Opens your email app so you can review and send your message.</p>
        </form>
      </Reveal>
    </>
  );
};

export default AppWrap(MotionWrap(Footer, 'app__footer'), 'contact', 'app__whitebg');
