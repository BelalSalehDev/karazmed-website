import { Container, Row, Col } from 'react-bootstrap'

function About() {
  return (
    <div className="about-page py-5">
      <Container>
        {/* Page Header */}
        <Row className="mb-5">
          <Col>
            <h1 className="display-4 fw-bold text-cherry mb-3">About Us</h1>
            <div className="title-underline bg-cherry"></div>
          </Col>
        </Row>

        {/* Company Overview */}
        <Row className="mb-5">
          <Col lg={6} className="mb-4 mb-lg-0">
            <h2 className="h3 fw-bold mb-3">KARAZ MEDICAL EST.</h2>
            <p className="lead text-muted">
              Distribution of Medical supplies and Healthcare products.
            </p>
            <p>
              Karaz Medical Est. is a leading distributor of medical supplies and healthcare 
              products in Jordan. We are committed to providing high-quality medical devices 
              and equipment to healthcare facilities, ensuring the best care for patients.
            </p>
            <p>
              Our extensive product portfolio includes cutting-edge medical technology from 
              trusted international manufacturers, serving hospitals, clinics, and healthcare 
              professionals across the region.
            </p>
          </Col>
          <Col lg={6}>
            <div className="about-image-placeholder bg-cherry-light rounded-3 p-5 text-center h-100 d-flex align-items-center justify-content-center">
              <div>
                <i className="bi bi-building fs-1 text-cherry mb-3"></i>
                <p className="fw-bold text-cherry">Karaz Medical Est.</p>
              </div>
            </div>
          </Col>
        </Row>

        {/* Mission & Values */}
        <Row className="mb-5">
          <Col md={6} className="mb-4">
            <div className="bg-light rounded-3 p-4 h-100">
              <h3 className="h4 fw-bold mb-3">
                <i className="bi bi-bullseye text-cherry me-2"></i>
                Our Mission
              </h3>
              <p>
                To provide healthcare professionals with reliable access to high-quality 
                medical supplies and equipment, supporting excellent patient care throughout 
                Jordan and beyond.
              </p>
            </div>
          </Col>
          <Col md={6} className="mb-4">
            <div className="bg-light rounded-3 p-4 h-100">
              <h3 className="h4 fw-bold mb-3">
                <i className="bi bi-star text-cherry me-2"></i>
                Our Values
              </h3>
              <p>
                Quality, reliability, and customer service are at the heart of everything 
                we do. We build lasting partnerships with our clients and suppliers based 
                on trust and excellence.
              </p>
            </div>
          </Col>
        </Row>

        {/* Why Choose Us */}
        <Row>
          <Col>
            <h2 className="h3 fw-bold mb-4">Why Choose Karaz Medical?</h2>
            <Row className="g-3">
              <Col md={6}>
                <div className="d-flex align-items-start">
                  <i className="bi bi-check-circle-fill text-cherry fs-4 me-3 mt-1"></i>
                  <div>
                    <h4 className="h6 fw-bold">Quality Assurance</h4>
                    <p className="text-muted mb-0">All products meet international quality standards</p>
                  </div>
                </div>
              </Col>
              <Col md={6}>
                <div className="d-flex align-items-start">
                  <i className="bi bi-check-circle-fill text-cherry fs-4 me-3 mt-1"></i>
                  <div>
                    <h4 className="h6 fw-bold">Wide Product Range</h4>
                    <p className="text-muted mb-0">Comprehensive selection of medical supplies</p>
                  </div>
                </div>
              </Col>
              <Col md={6}>
                <div className="d-flex align-items-start">
                  <i className="bi bi-check-circle-fill text-cherry fs-4 me-3 mt-1"></i>
                  <div>
                    <h4 className="h6 fw-bold">Expert Support</h4>
                    <p className="text-muted mb-0">Professional guidance from experienced team</p>
                  </div>
                </div>
              </Col>
              <Col md={6}>
                <div className="d-flex align-items-start">
                  <i className="bi bi-check-circle-fill text-cherry fs-4 me-3 mt-1"></i>
                  <div>
                    <h4 className="h6 fw-bold">Reliable Service</h4>
                    <p className="text-muted mb-0">Timely delivery and dedicated customer support</p>
                  </div>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default About
