import { useState } from "react";
import { Col, Row, Alert } from "react-bootstrap";

export const Newsletter = () => {
  const [demo, setDemo] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setDemo(true);
  };

  return (
    <Col lg={12}>
      <div className="newsletter-bx wow slideInUp">
        <Row>
          <Col lg={12} md={6} xl={5}>
            <h3>Subscribe to our Newsletter<br /> & Never miss latest updates</h3>
            <p>Demo form: subscriptions are not submitted or stored.</p>
            {demo && <Alert role="status">Demo only: your email was not submitted or stored.</Alert>}
          </Col>
          <Col md={6} xl={7}>
            <form onSubmit={handleSubmit}>
              <div className="new-email-bx">
                <input aria-label="Newsletter email address" type="email" required maxLength={254}
                  placeholder="Email Address" />
                <button type="submit">Submit</button>
              </div>
            </form>
          </Col>
        </Row>
      </div>
    </Col>
  );
};
