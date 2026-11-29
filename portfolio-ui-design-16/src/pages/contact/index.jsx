import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { meta } from "../../content_option";
import { Container, Row, Col, Alert } from "react-bootstrap";
import { contactConfig } from "../../content_option";

/** Contact page: form (name, email, message) sent via EmailJS; contact info and optional phone from contactConfig. */
export const ContactUs = () => {
  const [formData, setFormData] = useState({ email: "", name: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState(null);
  const pending = useRef(false);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (pending.current) return;

    const { YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, YOUR_USER_ID } = contactConfig;
    const configured = [YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, YOUR_USER_ID].every(
      (value, index) => typeof value === "string" && value.trim() !== "" &&
        value.trim().toLowerCase() !== ["service_id", "template_id", "user_id"][index],
    );
    if (!configured) {
      setNotice({ variant: "warning", message: "Contact form is not configured yet. Please use the email link instead." });
      return;
    }

    // A synchronous guard prevents repeat sends before React renders the disabled button.
    pending.current = true;
    setLoading(true);
    setNotice(null);
    try {
      await emailjs.send(YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, {
        from_name: formData.email,
        user_name: formData.name,
        to_name: contactConfig.YOUR_EMAIL,
        message: formData.message,
      }, { publicKey: YOUR_USER_ID });
      if (mounted.current) {
        setFormData({ email: "", name: "", message: "" });
        setNotice({ variant: "success", message: "Thank you for your message." });
      }
    } catch {
      if (mounted.current) {
        setNotice({ variant: "danger", message: "Unable to send your message. Please try again or use the email link." });
      }
    } finally {
      pending.current = false;
      if (mounted.current) setLoading(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  return (
    <HelmetProvider>
      <Container>
        <Helmet>
          <meta charSet="utf-8" />
          <title>{meta.title} | Contact</title>
          <meta name="description" content={meta.description} />
          {meta.keywords && <meta name="keywords" content={meta.keywords} />}
          {meta.canonicalUrl && <link rel="canonical" href={`${meta.canonicalUrl}/contact`} />}
          {meta.ogImage && <meta property="og:image" content={meta.ogImage} />}
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <h1 className="display-4 mb-4">Contact Me</h1>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>
        <Row className="sec_sp">
          <Col lg="12">
            {notice && (
              <Alert variant={notice.variant} className="rounded-0 co_alert" onClose={() => setNotice(null)} dismissible role="alert">
                <p className="my-0">{notice.message}</p>
              </Alert>
            )}
          </Col>
          <Col lg="5" className="mb-5">
            <h3 className="color_sec py-4">Get in touch</h3>
            <address>
              <strong>Email:</strong>{" "}
              <a href={`mailto:${contactConfig.YOUR_EMAIL}`}>
                {contactConfig.YOUR_EMAIL}
              </a>
              <br />
              <br />
              {Object.prototype.hasOwnProperty.call(contactConfig, "YOUR_FONE") ? (
                <p>
                  <strong>Phone:</strong> {contactConfig.YOUR_FONE}
                </p>
              ) : (
                ""
              )}
            </address>
            <p>{contactConfig.description}</p>
          </Col>
          <Col lg="7" className="d-flex align-items-center">
            <form onSubmit={handleSubmit} className="contact__form w-100" aria-busy={loading}>
              <fieldset disabled={loading}>
              <Row>
                <Col lg="6" className="form-group">
                  <label className="visually-hidden" htmlFor="name">Name</label>
                  <input
                    className="form-control"
                    id="name"
                    name="name"
                    placeholder="Name"
                    value={formData.name || ""}
                    type="text"
                    required
                    onChange={handleChange}
                  />
                </Col>
                <Col lg="6" className="form-group">
                  <label className="visually-hidden" htmlFor="email">Email</label>
                  <input
                    className="form-control rounded-0"
                    id="email"
                    name="email"
                    placeholder="Email"
                    type="email"
                    value={formData.email || ""}
                    required
                    onChange={handleChange}
                  />
                </Col>
              </Row>
              <label className="visually-hidden" htmlFor="message">Message</label>
              <textarea
                className="form-control rounded-0"
                id="message"
                name="message"
                placeholder="Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              <br />
              <Row>
                <Col lg="12" className="form-group">
                  <button className="btn ac_btn" type="submit">
                    {loading ? "Sending..." : "Send"}
                  </button>
                </Col>
              </Row>
              </fieldset>
            </form>
          </Col>
        </Row>
      </Container>
      <div className={loading ? "loading-bar" : "d-none"} aria-hidden="true"></div>
    </HelmetProvider>
  );
};
