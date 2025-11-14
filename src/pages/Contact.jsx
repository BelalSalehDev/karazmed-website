import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap'
import { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    alert('Thank you for contacting us! We will get back to you soon.')
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  return (
    <div className="contact-page py-5">
      <Container>
        {/* Page Header */}
        <Row className="mb-5">
          <Col>
            <h1 className="display-4 fw-bold text-cherry mb-3">Contact Us</h1>
            <div className="title-underline bg-cherry"></div>
            <p className="lead text-muted mt-3">
              Get in touch with our team
            </p>
          </Col>
        </Row>

        <Row className="g-5">
          {/* Contact Form */}
          <Col lg={7}>
            <Card className="border-0 shadow-sm">
              <Card.Body className="p-4">
                <h2 className="h4 fw-bold mb-4">Send us a Message</h2>
                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Full Name *</Form.Label>
                        <Form.Control
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Enter your name"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Email Address *</Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="your@email.com"
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Phone Number</Form.Label>
                        <Form.Control
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+962 XXX XXX XXX"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Subject *</Form.Label>
                        <Form.Control
                          type="text"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          placeholder="Message subject"
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-4">
                    <Form.Label>Message *</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={5}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Tell us how we can help you..."
                    />
                  </Form.Group>

                  <Button variant="cherry" type="submit" size="lg" className="px-5">
                    <i className="bi bi-send me-2"></i>
                    Send Message
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>

          {/* Contact Information */}
          <Col lg={5}>
            <Card className="border-0 shadow-sm mb-4 bg-cherry text-white">
              <Card.Body className="p-4">
                <h2 className="h4 fw-bold mb-4">
                  <i className="bi bi-info-circle me-2"></i>
                  Our Information
                </h2>
                
                <div className="contact-info-item mb-4">
                  <h3 className="h6 fw-bold mb-2">
                    <i className="bi bi-telephone-fill me-2"></i>
                    Mobile
                  </h3>
                  <a href="tel:+962789722637" className="text-white text-decoration-none">
                    +962 789722637
                  </a>
                </div>

                <div className="contact-info-item mb-4">
                  <h3 className="h6 fw-bold mb-2">
                    <i className="bi bi-printer-fill me-2"></i>
                    Telefax
                  </h3>
                  <p className="mb-0">+962 6 5062167</p>
                </div>

                <div className="contact-info-item mb-4">
                  <h3 className="h6 fw-bold mb-2">
                    <i className="bi bi-envelope-fill me-2"></i>
                    Email
                  </h3>
                  <a href="mailto:info@karazmed.com" className="text-white text-decoration-none">
                    info@karazmed.com
                  </a>
                </div>

                <div className="contact-info-item">
                  <h3 className="h6 fw-bold mb-2">
                    <i className="bi bi-geo-alt-fill me-2"></i>
                    Address
                  </h3>
                  <p className="mb-0">
                    Tareq Street, P.O. Box 4<br />
                    Amman 11947<br />
                    Jordan
                  </p>
                </div>
              </Card.Body>
            </Card>

            {/* Social Media / Quick Links */}
            <Card className="border-0 shadow-sm bg-light">
              <Card.Body className="p-4">
                <h3 className="h5 fw-bold mb-3">Connect With Us</h3>
                <div className="d-flex gap-3">
                  <a href="https://www.facebook.com/karaz.medical/" 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="btn btn-outline-cherry btn-lg rounded-circle"
                     style={{ width: '50px', height: '50px' }}>
                    <i className="bi bi-facebook"></i>
                  </a>
                  <a href="https://wa.me/00962789722637" 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="btn btn-outline-cherry btn-lg rounded-circle"
                     style={{ width: '50px', height: '50px' }}>
                    <i className="bi bi-whatsapp"></i>
                  </a>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Contact
