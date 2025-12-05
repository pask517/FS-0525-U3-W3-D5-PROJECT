import { Row, Col, Container } from "react-bootstrap"
import { House, HouseExclamation, MenuApp, Radar } from "react-bootstrap-icons"

const LeftAside = function () {
  return (
    <Col md={3} className="d-none d-md-block bg-secondary">
      <div className="ms-2">
        <img
          src="./src/assets/logos/music.svg"
          alt=""
          id="logo"
          className="mb-4 mt-3"
        />
        <div>
          <input type="text" className="d-block mb-3" placeholder="Search" />
        </div>
        <div>
          <a href="" className="text-decoration-none text-light">
            <House className="me-2" />
            Home
          </a>
        </div>
        <div>
          <a href="" className="text-decoration-none text-light">
            <MenuApp className="me-2" />
            Novitá
          </a>
        </div>
        <div>
          <a href="" className="text-decoration-none text-light">
            <Radar className="me-2" />
            Radio
          </a>
        </div>
      </div>
    </Col>
  )
}
export default LeftAside
