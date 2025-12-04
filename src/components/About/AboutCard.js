import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Karim Jbeli</span> from{" "}
            <span className="purple">Tunis, Tunisia</span>.
            <br />
            I hold a{" "}
            <span className="purple">Bachelor’s degree in Computer Science (GLSI) </span>
            and I’m currently in my{" "}
             <span className="purple">
              first year of a Master’s degree in Open Source Software Engineering
            </span>{" "}
            through <span className="purple">distance learning</span>.
            <br />
            This flexible format allows me to be{" "}
            <span className="purple">fully available and ready for professional opportunities</span>{" "}
            without any scheduling constraints.
            .
            <br />
            I’m passionate about{" "}
            <span className="purple">full-stack development</span>, especially
            building scalable backend systems and clean, intuitive web
            interfaces.
            <br />
            <br />

            Outside of development, I enjoy activities that keep me focused,
            creative, and inspired:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Strategy & logic games
            </li>
            <li className="about-activity">
              <ImPointRight /> Sports
            </li>
            <li className="about-activity">
              <ImPointRight /> Cinema
            </li>
            <li className="about-activity">
              <ImPointRight /> Drawing
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Build with purpose. Learn with curiosity. Improve with consistency."
          </p>
          <footer className="blockquote-footer">Karim</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
