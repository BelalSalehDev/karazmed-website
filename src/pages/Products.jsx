import { Container, Row, Col, Card } from 'react-bootstrap'
import { productsData } from '../data/productsData'

function Products() {
  return (
    <div className="products-page py-5">
      <Container>
        {/* Page Header */}
        <Row className="mb-5">
          <Col>
            <h1 className="display-4 fw-bold text-cherry mb-3">Our Products</h1>
            <div className="title-underline bg-cherry"></div>
            <p className="lead text-muted mt-3">
              High-quality medical supplies and healthcare products
            </p>
          </Col>
        </Row>

        {/* Products Grid */}
        <Row className="g-4">
          {productsData.map((product) => (
            <Col key={product.id} sm={6} lg={4} xl={3}>
              <Card className="h-100 product-card border-0 shadow-sm">
                <div className="product-image-wrapper bg-cherry-light">
                  <Card.Img 
                    variant="top" 
                    src={product.image} 
                    alt={product.name}
                    className="p-4"
                    style={{ objectFit: 'contain', height: '200px' }}
                  />
                </div>
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="h5 fw-bold text-cherry">
                    {product.name}
                  </Card.Title>
                  <Card.Text className="text-muted flex-grow-1">
                    {product.description}
                  </Card.Text>
                  <div className="mt-auto">
                    <span className="badge bg-cherry-light text-cherry px-3 py-2">
                      {product.category}
                    </span>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Categories Overview */}
        <Row className="mt-5 pt-5">
          <Col>
            <h2 className="h3 fw-bold mb-4">Product Categories</h2>
            <Row className="g-3">
              <Col md={6} lg={3}>
                <div className="category-box bg-light rounded-3 p-3 text-center">
                  <i className="bi bi-heart-pulse-fill fs-2 text-cherry mb-2"></i>
                  <h4 className="h6 fw-bold">Diagnostic Equipment</h4>
                </div>
              </Col>
              <Col md={6} lg={3}>
                <div className="category-box bg-light rounded-3 p-3 text-center">
                  <i className="bi bi-bandaid-fill fs-2 text-cherry mb-2"></i>
                  <h4 className="h6 fw-bold">Surgical Supplies</h4>
                </div>
              </Col>
              <Col md={6} lg={3}>
                <div className="category-box bg-light rounded-3 p-3 text-center">
                  <i className="bi bi-thermometer-half fs-2 text-cherry mb-2"></i>
                  <h4 className="h6 fw-bold">Patient Monitoring</h4>
                </div>
              </Col>
              <Col md={6} lg={3}>
                <div className="category-box bg-light rounded-3 p-3 text-center">
                  <i className="bi bi-droplet-fill fs-2 text-cherry mb-2"></i>
                  <h4 className="h6 fw-bold">Laboratory Devices</h4>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Products
