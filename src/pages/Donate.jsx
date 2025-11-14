import { Container, Row, Col, Card, Button } from 'react-bootstrap'

function Donate() {
  return (
    <div className="donate-page py-5">
      <Container>
        {/* Page Header */}
        <Row className="mb-5">
          <Col>
            <h1 className="display-4 fw-bold text-cherry mb-3">Support Healthcare</h1>
            <div className="title-underline bg-cherry"></div>
            <p className="lead text-muted mt-3">
              Help us provide essential medical supplies to those in need
            </p>
          </Col>
        </Row>

        {/* Main Content */}
        <Row className="justify-content-center">
          <Col lg={8}>
            <Card className="border-0 shadow-sm mb-4">
              <Card.Body className="p-5">
                <div className="text-center mb-4">
                  <i className="bi bi-heart-fill fs-1 text-cherry mb-3"></i>
                  <h2 className="h3 fw-bold mb-3">Make a Difference</h2>
                  <p className="text-muted">
                    Your generous donation helps us provide medical supplies and healthcare 
                    products to underprivileged communities and healthcare facilities in need.
                  </p>
                </div>

                <div className="bg-cherry-light rounded-3 p-4 mb-4">
                  <h3 className="h5 fw-bold mb-3">How Your Donation Helps</h3>
                  <ul className="mb-0">
                    <li className="mb-2">Provide essential medical supplies to underserved communities</li>
                    <li className="mb-2">Support healthcare facilities with critical equipment</li>
                    <li className="mb-2">Enable medical training programs for healthcare professionals</li>
                    <li className="mb-2">Assist in emergency medical response initiatives</li>
                  </ul>
                </div>

                <div className="text-center mt-5">
                  <h3 className="h5 fw-bold mb-3">Get in Touch to Donate</h3>
                  <p className="text-muted mb-4">
                    Contact us to learn more about donation opportunities and how you can contribute.
                  </p>
                  <div className="d-flex gap-3 justify-content-center flex-wrap">
                    <Button variant="cherry" size="lg" href="mailto:info@karazmed.com">
                      <i className="bi bi-envelope me-2"></i>
                      Email Us
                    </Button>
                    <Button variant="outline-cherry" size="lg" href="tel:+962789722637">
                      <i className="bi bi-telephone me-2"></i>
                      Call Us
                    </Button>
                  </div>
                </div>
              </Card.Body>
            </Card>

            {/* Impact Stats */}
            <Row className="g-4 text-center">
              <Col sm={6} md={3}>
                <div className="stat-box">
                  <i className="bi bi-people fs-2 text-cherry mb-2"></i>
                  <h4 className="h2 fw-bold text-cherry mb-0">100+</h4>
                  <p className="text-muted small mb-0">Communities Served</p>
                </div>
              </Col>
              <Col sm={6} md={3}>
                <div className="stat-box">
                  <i className="bi bi-hospital fs-2 text-cherry mb-2"></i>
                  <h4 className="h2 fw-bold text-cherry mb-0">50+</h4>
                  <p className="text-muted small mb-0">Healthcare Facilities</p>
                </div>
              </Col>
              <Col sm={6} md={3}>
                <div className="stat-box">
                  <i className="bi bi-box-seam fs-2 text-cherry mb-2"></i>
                  <h4 className="h2 fw-bold text-cherry mb-0">1000+</h4>
                  <p className="text-muted small mb-0">Supplies Distributed</p>
                </div>
              </Col>
              <Col sm={6} md={3}>
                <div className="stat-box">
                  <i className="bi bi-heart fs-2 text-cherry mb-2"></i>
                  <h4 className="h2 fw-bold text-cherry mb-0">100%</h4>
                  <p className="text-muted small mb-0">Impact Transparency</p>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Donate
