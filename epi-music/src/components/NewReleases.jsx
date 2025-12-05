import { useEffect, useState } from "react"
import { Col, Container, Row, Card } from "react-bootstrap"
import { ArrowRight } from "react-bootstrap-icons"
const NewReleases = function (props) {
  const URL = `https://striveschool-api.herokuapp.com/api/deezer/search?q=${props.singer}`
  const [songs, setSongs] = useState([])
  const fetchTracks = function () {
    fetch(URL)
      .then((res) => {
        return res.json()
      })
      .then((array) => {
        setSongs(array.data.slice(0, 10))
        console.log(array.data.slice(0, 10))
      })
      .catch((err) => console.log(err))
  }
  useEffect(() => {
    fetchTracks()
  }, [])
  return (
    <Container fluid className="px-5 mt-3 ">
      <div className="me-5 pe-5">
        <h2>Nuove uscite {<ArrowRight />}</h2>
      </div>
      <Row className="bg-dark">
        {songs.map((song) => {
          return (
            <Col xs={4} md={3} className="mb-3" key={song.id}>
              <Card className="bg-dark border-0 text-light">
                <Card.Img variant="top" src={song.artist.picture} />
                <Card.Body>
                  <Card.Title>{song.title}</Card.Title>
                  <Card.Text>
                    Some quick example text to build on the card title and make
                    up the bulk of the card's content.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          )
        })}
        <h1>
          MI SCUSO MA SONO RIUSCITO A FARE SOLO QUESTO,DA UN MESE A QUESTA PARTE
          STO FACENDO VIA VAI ASSURDI PER DEI MOTIVI MIEI,MI DISPIACE :(
        </h1>
      </Row>
    </Container>
  )
}
export default NewReleases
