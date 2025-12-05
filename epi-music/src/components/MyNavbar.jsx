import { Container, Navbar, Nav, Col, Row } from "react-bootstrap"

const MyNavbar = function () {
  return (
    <Navbar expand="md" bg="secondary" className="d-md-none ">
      <Container className="w-100">
        <Row className="w-100 justify-content-between">
          <Col xs={3}>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#link">Link</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Col>
          <Col xs={6} className="text-center">
            <img src="./src/assets/logos/music.svg" alt="" className="mt-2" />
          </Col>
          <Col xs={2}>
            <Nav>
              <Nav.Link href="#home" className="text-danger">
                Accedi
              </Nav.Link>
            </Nav>
          </Col>
        </Row>
      </Container>
    </Navbar>
  )
}
export default MyNavbar
