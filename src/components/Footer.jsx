import { Container, Row, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-dark text-white py-5 mt-auto">
      <Container>
        <Row className="g-4">
          {/* Company Info */}
          <Col lg={4} md={6}>
            <h3 className="h5 fw-bold mb-3 text-cherry-light">
              <i className="bi bi-heart-pulse-fill me-2"></i>
              KARAZ MEDICAL EST.
            </h3>
            <p className="text-white-50 mb-3">
              Distribution of Medical supplies and Healthcare products across Jordan and the region.
            </p>
            <div className="social-links">
              <a 
                href="https://www.facebook.com/karaz.medical/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-outline-light btn-sm rounded-circle me-2"
                style={{ width: '40px', height: '40px' }}
              >
                <i className="bi bi-facebook"></i>
              </a>
              <a 
                href="https://wa.me/00962789722637" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-outline-light btn-sm rounded-circle"
                style={{ width: '40px', height: '40px' }}
              >
                <i className="bi bi-whatsapp"></i>
              </a>
            </div>
          </Col>

          {/* Quick Links */}
          <Col lg={2} md={6}>
            <h4 className="h6 fw-bold mb-3 text-cherry-light">Quick Links</h4>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-white-50 text-decoration-none hover-cherry">
                  Home
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/about" className="text-white-50 text-decoration-none hover-cherry">
                  About
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/products" className="text-white-50 text-decoration-none hover-cherry">
                  Products
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/services" className="text-white-50 text-decoration-none hover-cherry">
                  Services
                </Link>
              </li>
            </ul>
          </Col>

          {/* More Links */}
          <Col lg={2} md={6}>
            <h4 className="h6 fw-bold mb-3 text-cherry-light">More</h4>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/partners" className="text-white-50 text-decoration-none hover-cherry">
                  Partners
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/donate" className="text-white-50 text-decoration-none hover-cherry">
                  Donate
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/contact" className="text-white-50 text-decoration-none hover-cherry">
                  Contact
                </Link>
              </li>
            </ul>
          </Col>

          {/* Contact Info */}
          <Col lg={4} md={6}>
            <h4 className="h6 fw-bold mb-3 text-cherry-light">Contact Information</h4>
            <ul className="list-unstyled text-white-50">
              <li className="mb-2">
                <i className="bi bi-telephone-fill me-2 text-cherry-light"></i>
                <a href="tel:+962789722637" className="text-white-50 text-decoration-none">
                  +962 789722637
                </a>
              </li>
              <li className="mb-2">
                <i className="bi bi-printer-fill me-2 text-cherry-light"></i>
                +962 6 5062167
              </li>
              <li className="mb-2">
                <i className="bi bi-envelope-fill me-2 text-cherry-light"></i>
                <a href="mailto:info@karazmed.com" className="text-white-50 text-decoration-none">
                  info@karazmed.com
                </a>
              </li>
              <li className="mb-2">
                <i className="bi bi-geo-alt-fill me-2 text-cherry-light"></i>
                Tareq Street, P.O. Box 4<br />
                <span className="ms-4">Amman 11947, Jordan</span>
              </li>
            </ul>
          </Col>
        </Row>

        {/* Copyright */}
        <Row className="mt-4 pt-4 border-top border-secondary">
          <Col className="text-center text-white-50">
            <p className="mb-0">
              &copy; {new Date().getFullYear()} Karaz Medical Est. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer
