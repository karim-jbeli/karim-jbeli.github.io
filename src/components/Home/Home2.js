import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I’m a Software Developer who enjoys turning ideas into clean,
              reliable, and scalable applications. I’ve explored many technologies
              throughout my journey, and I naturally gravitated toward building
              high-performance systems and smooth, intuitive user interfaces.
              <br /><br />
              I work comfortably with
              <i>
                <b className="purple"> Python, JavaScript, and Java </b>
              </i>
              and I’m always excited to solve problems on both the backend and the frontend.
              <br /><br />
              I’m especially interested in designing and developing
              <i>
                <b className="purple"> modern Web Applications </b>
              </i>
              that are fast, scalable, and pleasant to use.
              <br /><br />
              Whenever I can, I build projects with
              <b className="purple"> Spring Boot </b> and powerful frontend frameworks such as{" "}
              <i>
                <b className="purple">React.js</b> and <b className="purple">Angular</b>.
              </i>
            </p>

          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
