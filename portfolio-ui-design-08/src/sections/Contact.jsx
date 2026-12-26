import emailjs from '@emailjs/browser';
import { useRef, useState } from 'react';

import useAlert from '../hooks/useAlert.js';
import Alert from '../components/Alert.jsx';

const Contact = () => {
  const submitting = useRef(false);

  const { alert, showAlert, hideAlert } = useAlert();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({ name: '', email: '', message: '' });

  /** Controlled input: updates form state by field name (name, email, message). */
  const handleChange = ({ target: { name, value } }) => {
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting.current) return;

    const serviceId = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      showAlert({ text: 'Demo only: your message was not sent or stored.', type: 'success' });
      return;
    }

    submitting.current = true;
    setLoading(true);
    hideAlert();
    try {
      await emailjs.send(serviceId, templateId, {
        from_name: form.name,
        to_name: 'Portfolio owner',
        from_email: form.email,
        to_email: 'contact@arnobmahmud.com',
        message: form.message,
      }, publicKey);
      setForm({ name: '', email: '', message: '' });
      showAlert({ text: 'Thank you for your message 😃', type: 'success' });
    } catch {
      showAlert({ text: "I didn't receive your message. Please try again.", type: 'danger' });
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  };

  return (
    <section className="c-space my-20" id="contact">
      {alert.show && <Alert {...alert} />}

      <div className="relative min-h-screen flex items-center justify-center flex-col">
        <img src="/assets/terminal.png" alt="terminal-bg" className="absolute inset-0 min-h-screen" />

        <div className="contact-container">
          <h3 data-reveal className="head-text">Let&apos;s talk</h3>
          <p data-reveal data-reveal-index="1" className="text-lg text-white-600 mt-3">
            Whether you’re looking to build a new website, improve your existing platform, or bring a unique project to
            life, I’m here to help.
          </p>

          <form onSubmit={handleSubmit} className="mt-12 flex flex-col space-y-7">
            <label data-reveal className="space-y-3">
              <span className="field-label">Full Name</span>
              <input
                type="text"
                disabled={loading}
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="field-input"
                placeholder="ex., John Doe"
              />
            </label>

            <label data-reveal className="space-y-3">
              <span className="field-label">Email address</span>
              <input
                type="email"
                disabled={loading}
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="field-input"
                placeholder="ex., johndoe@gmail.com"
              />
            </label>

            <label data-reveal className="space-y-3">
              <span className="field-label">Your message</span>
              <textarea
                disabled={loading}
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                className="field-input"
                placeholder="Share your thoughts or inquiries..."
              />
            </label>

            <button data-reveal className="field-btn" type="submit" disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}

              <img src="/assets/arrow-up.png" alt="arrow-up" className="field-btn_arrow" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
