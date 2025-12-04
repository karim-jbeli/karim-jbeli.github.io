import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

import skill from "../../Assets/Projects/skillmanager.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={skill}
              isBlog={false}
              title="Intelligent Project Management and HR Optimization Platform"
              description="Built an intelligent platform for project management and HR optimization with secure JWT authentication, microservices architecture, automatic task assignment, CV skill extraction using NLP, and Job Shop Scheduling optimization. Technologies: Spring Boot, Angular, Python, MySQL."
              ghLink="https://github.com/karim-jbeli/Skill-Manager"
              /* demoLink="https://chatify-49.web.app/" */
            />
          </Col>




        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
