import { Container, Row, Col, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section bg-cherry-gradient text-white py-5">
        <Container>
          <Row className="align-items-center min-vh-50">
            <Col lg={6} className="text-center text-lg-start">
              <h1 className="display-3 fw-bold mb-4">KARAZ MEDICAL EST.</h1>
              <p className="lead fs-4 mb-4">
                Distribution of Medical supplies and Healthcare products.
              </p>
              <div className="d-flex gap-3 justify-content-center justify-content-lg-start flex-wrap">
                <Button as={Link} to="/contact" variant="light" size="lg" className="px-4 py-3">
                  CONTACT US
                </Button>
                <Button as={Link} to="/products" variant="outline-light" size="lg" className="px-4 py-3">
                  OUR PRODUCTS
                </Button>
              </div>
            </Col>
            <Col lg={6} className="mt-5 mt-lg-0">
              <div className="hero-image-placeholder bg-white bg-opacity-10 rounded-4 p-5 text-center">
                <i className="bi bi-hospital fs-1 text-white"></i>
                <p className="mt-3 mb-0">Medical Excellence</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <Container>
          <Row className="g-4">
            <Col md={4}>
              <div className="feature-card text-center p-4 h-100 bg-light rounded-3">
                <div className="feature-icon mb-3">
                  <i className="bi bi-boxes fs-1 text-cherry"></i>
                </div>
                <h3 className="h4 fw-bold">Quality Products</h3>
                <p className="text-muted">
                  Wide range of medical supplies and healthcare products from trusted manufacturers.
                </p>
                <Button as={Link} to="/products" variant="outline-cherry" className="mt-2">
                  View Products
                </Button>
              </div>
            </Col>
            <Col md={4}>
              <div className="feature-card text-center p-4 h-100 bg-light rounded-3">
                <div className="feature-icon mb-3">
                  <i className="bi bi-heart-pulse fs-1 text-cherry"></i>
                </div>
                <h3 className="h4 fw-bold">Healthcare Services</h3>
                <p className="text-muted">
                  Comprehensive healthcare solutions and professional medical support services.
                </p>
                <Button as={Link} to="/services" variant="outline-cherry" className="mt-2">
                  Our Services
                </Button>
              </div>
            </Col>
            <Col md={4}>
              <div className="feature-card text-center p-4 h-100 bg-light rounded-3">
                <div className="feature-icon mb-3">
                  <i className="bi bi-people fs-1 text-cherry"></i>
                </div>
                <h3 className="h4 fw-bold">Trusted Partners</h3>
                <p className="text-muted">
                  Collaboration with leading medical device manufacturers and healthcare providers.
                </p>
                <Button as={Link} to="/partners" variant="outline-cherry" className="mt-2">
                  Our Partners
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Call to Action */}
      <section className="cta-section bg-cherry-light py-5">
        <Container>
          <Row className="justify-content-center text-center">
            <Col lg={8}>
              <h2 className="display-5 fw-bold mb-4">Ready to Partner with Us?</h2>
              <p className="lead mb-4">
                Get in touch with our team to learn more about our products and services.
              </p>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <Button as={Link} to="/contact" variant="cherry" size="lg">
                  <i className="bi bi-envelope me-2"></i>
                  Contact Us
                </Button>
                <Button as={Link} to="/about" variant="outline-cherry" size="lg">
                  <i className="bi bi-info-circle me-2"></i>
                  Learn More
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  )
}

export default Home
