import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }
  return (
    <section id="contact" className="contact-section section-wrap">
      <div className="contact-copy reveal">
        <p className="eyebrow">06 / START A CONVERSATION</p>
        <h2>
          Let’s make
          <br />
          <em>something useful.</em>
        </h2>
        <p>
          Have an idea worth exploring? This sample form shows the interaction
          without sending or storing your information.
        </p>
        <a href="mailto:contact@arnobmahmud.com">CONTACT@ARNOBMAHMUD.COM ↗</a>
      </div>
      <form className="contact-form reveal" onSubmit={handleSubmit}>
        <p className="form-label">PROJECT INQUIRY / DEMO</p>
        <p className="form-note">Demo only: messages are not sent or stored.</p>
        <label>
          Name{" "}
          <input name="name" autoComplete="name" required maxLength={100} />
        </label>
        <label>
          Email{" "}
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
          />
        </label>
        <label>
          What are you imagining?{" "}
          <textarea name="message" required rows={4} maxLength={5000} />
        </label>
        <button type="submit" className="button button-blue">
          SEND A NOTE ↗
        </button>
        <p role="status" aria-live="polite">
          {submitted ? "Demo only: your message was not sent or stored." : ""}
        </p>
      </form>
    </section>
  );
}
