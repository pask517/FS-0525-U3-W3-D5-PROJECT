import { Col, Container, Row } from "react-bootstrap"
import {
  BarChart,
  FastForward,
  Play,
  Repeat,
  Rewind,
  Shuffle,
  Sliders,
  VolumeUp,
} from "react-bootstrap-icons"

const MediumNavbar = function () {
  return (
    <Container className="d-none d-md-block">
      <Row>
        <Col md={4}>
          <div className="fs-4 mt-2 text-center">
            <Shuffle className="me-3" />
            <Rewind className="me-2" />
            <Play className="me-2" />
            <FastForward className="me-3" />
            <Repeat />
          </div>
        </Col>
        <Col md={6}>
          <div className="fs-4 bg-secondary text-center mt-2 pb-2  rounded-1">
            <img src="./src/assets/logos/apple.svg" alt="" />
          </div>
        </Col>
        <Col md={2}>
          <div className="fs-4 mt-2 text-center">
            <VolumeUp className="me-2" />
            <Sliders />
          </div>
        </Col>
      </Row>
    </Container>
  )
}
export default MediumNavbar
