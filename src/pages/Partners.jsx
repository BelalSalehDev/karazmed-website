import { Container, Row, Col, Card } from 'react-bootstrap'

function Partners() {
  const partners = [
    { id: 1, name: 'Global Medical Devices Inc.', category: 'Medical Equipment' },
    { id: 2, name: 'Healthcare Solutions Ltd.', category: 'Diagnostic Systems' },
    { id: 3, name: 'MediTech International', category: 'Surgical Instruments' },
    { id: 4, name: 'Advanced Diagnostics Co.', category: 'Laboratory Equipment' },
    { id: 5, name: 'CareTech Systems', category: 'Patient Monitoring' },
    { id: 6, name: 'Surgical Innovations', category: 'Surgical Supplies' }
  ]

  return (
    <div className="partners-page py-5">
      <Container>
        {/* Page Header */}
        <Row className="mb-5">
          <Col>
            <h1 className="display-4 fw-bold text-cherry mb-3">Our Partners</h1>
            <div className="title-underline bg-cherry"></div>
            <p className="lead text-muted mt-3">
              Trusted partnerships with leading medical device manufacturers
            </p>
          </Col>
        </Row>

        {/* Partners Grid */}
        <Row className="g-4 mb-5">
          {partners.map((partner) => (
            <Col key={partner.id} sm={6} lg={4}>
              <Card className="h-100 partner-card border-0 shadow-sm text-center">
                <Card.Body className="d-flex flex-column align-items-center justify-content-center p-4">
                  <div className="partner-logo mb-3 bg-cherry-light rounded-circle d-flex align-items-center justify-content-center" 
                       style={{ width: '100px', height: '100px' }}>
                    <i className="bi bi-building fs-2 text-cherry"></i>
                  </div>
                  <Card.Title className="h5 fw-bold">
                    {partner.name}
                  </Card.Title>
                  <Card.Text className="text-muted">
                    {partner.category}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Partnership Benefits */}
        <Row className="mt-5">
          <Col>
            <h2 className="h3 fw-bold mb-4 text-center">Why Partner With Us?</h2>
            <Row className="g-4">
              <Col md={6} lg={3}>
                <div className="text-center">
                  <div className="benefit-icon mb-3">
                    <i className="bi bi-globe fs-1 text-cherry"></i>
                  </div>
                  <h4 className="h6 fw-bold">Global Network</h4>
                  <p className="text-muted small">
                    Access to international manufacturers
                  </p>
                </div>
              </Col>
              <Col md={6} lg={3}>
                <div className="text-center">
                  <div className="benefit-icon mb-3">
                    <i className="bi bi-shield-check fs-1 text-cherry"></i>
                  </div>
                  <h4 className="h6 fw-bold">Quality Assured</h4>
                  <p className="text-muted small">
                    Certified and approved products
                  </p>
                </div>
              </Col>
              <Col md={6} lg={3}>
                <div className="text-center">
                  <div className="benefit-icon mb-3">
                    <i className="bi bi-graph-up fs-1 text-cherry"></i>
                  </div>
                  <h4 className="h6 fw-bold">Market Reach</h4>
                  <p className="text-muted small">
                    Extensive distribution network
                  </p>
                </div>
              </Col>
              <Col md={6} lg={3}>
                <div className="text-center">
                  <div className="benefit-icon mb-3">
                    <i className="bi bi-people fs-1 text-cherry"></i>
                  </div>
                  <h4 className="h6 fw-bold">Expert Team</h4>
                  <p className="text-muted small">
                    Professional sales and support
                  </p>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>

        {/* CTA */}
        <Row className="mt-5">
          <Col lg={8} className="mx-auto">
            <div className="bg-cherry text-white rounded-3 p-5 text-center">
              <h2 className="h3 fw-bold mb-3">Interested in Partnership?</h2>
              <p className="mb-0">
                Contact us to explore partnership opportunities and expand your market reach.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Partners
