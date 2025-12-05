import { Col } from "react-bootstrap"
import MyNavbar from "./MyNavbar"
import MediumNavbar from "./MediumNavbar"
import MainList from "./MainList"
import NewReleases from "./NewReleases"

const MainContent = function () {
  return (
    <Col className="px-0">
      <MyNavbar />
      <MediumNavbar />
      <MainList />
      <NewReleases singer="Pupo" />
    </Col>
  )
}
export default MainContent
