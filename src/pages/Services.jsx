import { Container, Row, Col, Card } from 'react-bootstrap'

function Services() {
  const services = [
    {
      id: 1,
      icon: 'bi-truck',
      title: 'Distribution Services',
      description: 'Reliable distribution of medical supplies and healthcare products across Jordan.'
    },
    {
      id: 2,
      icon: 'bi-tools',
      title: 'Installation & Setup',
      description: 'Professional installation and setup of medical equipment and devices.'
    },
    {
      id: 3,
      icon: 'bi-person-check',
      title: 'Training & Support',
      description: 'Comprehensive training programs for healthcare professionals on equipment usage.'
    },
    {
      id: 4,
      icon: 'bi-shield-check',
      title: 'Maintenance Services',
      description: 'Regular maintenance and calibration services for medical equipment.'
    },
    {
      id: 5,
      icon: 'bi-headset',
      title: 'Technical Support',
      description: '24/7 technical support and troubleshooting for all our products.'
    },
    {
      id: 6,
      icon: 'bi-clipboard-data',
      title: 'Consultation',
      description: 'Expert consultation on selecting the right medical equipment for your needs.'
    }
  ]

  return (
    <div className="services-page py-5">
      <Container>
        {/* Page Header */}
        <Row className="mb-5">
          <Col>
            <h1 className="display-4 fw-bold text-cherry mb-3">Our Services</h1>
            <div className="title-underline bg-cherry"></div>
            <p className="lead text-muted mt-3">
              Comprehensive healthcare solutions and support services
            </p>
          </Col>
        </Row>

        {/* Services Grid */}
        <Row className="g-4 mb-5">
          {services.map((service) => (
            <Col key={service.id} md={6} lg={4}>
              <Card className="h-100 service-card border-0 shadow-sm">
                <Card.Body className="text-center p-4">
                  <div className="service-icon mb-3">
                    <i className={`bi ${service.icon} fs-1 text-cherry`}></i>
                  </div>
                  <Card.Title className="h4 fw-bold mb-3">
                    {service.title}
                  </Card.Title>
                  <Card.Text className="text-muted">
                    {service.description}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Additional Info */}
        <Row className="mt-5">
          <Col lg={8} className="mx-auto">
            <div className="bg-cherry-light rounded-3 p-5 text-center">
              <h2 className="h3 fw-bold mb-3">Need More Information?</h2>
              <p className="mb-4">
                Our team is ready to discuss your specific requirements and provide 
                customized solutions for your healthcare facility.
              </p>
              <div className="d-flex gap-3 justify-content-center align-items-center flex-wrap">
                <div>
                  <i className="bi bi-telephone-fill text-cherry me-2"></i>
                  <strong>+962 789722637</strong>
                </div>
                <div>
                  <i className="bi bi-envelope-fill text-cherry me-2"></i>
                  <strong>info@karazmed.com</strong>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Services
