import React from 'react';
import { HiOutlineMail, HiOutlinePhone } from 'react-icons/hi';
import { AppWrap, MotionWrap } from '../../wrapper';
import Reveal from '../../components/Reveal';
import './Footer.scss';

// Contact uses the visitor's email or phone app; no message is sent by this site.
const Footer = () => (
  <>
    <Reveal><h2 className="head-text">Take a coffee &amp; chat with me</h2></Reveal>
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
    <Reveal index={4}><a className="contact-action" href="mailto:contact@arnobmahmud.com">Write an email <span aria-hidden="true">↗</span></a></Reveal>
  </>
);

export default AppWrap(MotionWrap(Footer, 'app__footer'), 'contact', 'app__whitebg');
