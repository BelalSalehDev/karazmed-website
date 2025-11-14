import { Navbar, Nav, Container, Button } from 'react-bootstrap'
import { Link, NavLink } from 'react-router-dom'

function Navigation() {
  return (
    <Navbar bg="white" expand="lg" className="shadow-sm py-3 sticky-top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-4 text-cherry">
          <i className="bi bi-heart-pulse-fill me-2"></i>
          KARAZ MEDICAL EST.
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav">
          <span className="navbar-toggler-icon"></span>
        </Navbar.Toggle>
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-lg-center">
            <Nav.Link as={NavLink} to="/" className="px-3 fw-500">
              HOME
            </Nav.Link>
            <Nav.Link as={NavLink} to="/about" className="px-3 fw-500">
              ABOUT
            </Nav.Link>
            <Nav.Link as={NavLink} to="/products" className="px-3 fw-500">
              PRODUCTS
            </Nav.Link>
            <Nav.Link as={NavLink} to="/services" className="px-3 fw-500">
              SERVICES
            </Nav.Link>
            <Nav.Link as={NavLink} to="/partners" className="px-3 fw-500">
              PARTNERS
            </Nav.Link>
            <Nav.Link as={NavLink} to="/donate" className="px-3 fw-500">
              DONATE
            </Nav.Link>
            <Button 
              as={Link} 
              to="/contact" 
              variant="cherry" 
              className="ms-lg-3 mt-3 mt-lg-0"
            >
              <i className="bi bi-envelope me-2"></i>
              CONTACT US
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Navigation
