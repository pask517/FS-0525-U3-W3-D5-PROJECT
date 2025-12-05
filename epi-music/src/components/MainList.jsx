import { Container, Row, Col, Card } from "react-bootstrap"
const MainList = function () {
  return (
    <Container fluid className="px-5 mt-3 ">
      <div className="me-5 pe-5">
        <h1>Novitá</h1>
        <hr />
      </div>
      <Row>
        <Col xs={6} className=" fw-bold">
          <Card className="bg-dark text-light border-0 h-100 p-0">
            <Card.Title className="text-secondary fs-6">
              NUOVA STAZIONE RADIO
            </Card.Title>
            <Card.Text>
              Rilassati,al resto ci pensiamo noi.Ascolta Apple Music Chill.
            </Card.Text>
            <Card.Img variant="top" src="./src/assets/images/1a.png" />
          </Card>
        </Col>
        <Col xs={6} className=" fw-bold ">
          <Card className="bg-dark text-light border-0 h-100 p-0">
            <Card.Title className="text-secondary fs-6">
              NUOVA STAZIONE RADIO
            </Card.Title>
            <Card.Text>Ecco la nuova casa della musica latina.</Card.Text>
            <Card.Img variant="top" src="./src/assets/images/1b.png" />
          </Card>
        </Col>
      </Row>
    </Container>
  )
}
export default MainList
