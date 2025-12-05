import { Row, Container } from "react-bootstrap"
import "bootstrap/dist/css/bootstrap.min.css"
import "./App.css"
import LeftAside from "./components/LeftAside"
import MainContent from "./components/MainContent"

function App() {
  return (
    <Container fluid className="bg-dark text-light h-100 mx-0">
      <Row className="h-100">
        <LeftAside />
        <MainContent />
      </Row>
    </Container>
  )
}

export default App
