import { Container, Row, Col } from "react-bootstrap"
import Reveal from "./Reveal"
import { useContent } from "../hooks/useContent"

function ProjectCard({ project, ui, featured }) {
  return (
    <article className={`project-card h-100 ${featured ? "project-card--featured" : ""}`}>
      <div className="project-card__header">
        <h3 className="project-card__name">{project.name}</h3>
        <span className="project-card__role">{project.role}</span>
      </div>
      <p className="project-card__desc">{project.description}</p>
      <div className="project-card__stack">
        {project.stack.map((tech) => (
          <span className="tag tag--mono" key={tech}>
            {tech}
          </span>
        ))}
      </div>
      {(project.demo || project.link) && (
        <div className="project-card__links">
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="project-card__link">
              {ui.projects.demo} →
            </a>
          )}
          {project.link && (
            <a href={project.link} target="_blank" rel="noreferrer" className="project-card__link">
              {ui.projects.code} →
            </a>
          )}
        </div>
      )}
    </article>
  )
}

function Projects() {
  const { projects, ui } = useContent()
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="section">
      <Container>
        <Reveal>
          <Row>
            <Col xs={12}>
              <p className="section__eyebrow">{ui.projects.eyebrow}</p>
              <h2 className="section__title">{ui.projects.title}</h2>
            </Col>
          </Row>
        </Reveal>

        <Row className="g-4">
          {featured.map((project, i) => (
            <Reveal as={Col} xs={12} lg={6} key={project.id} delay={i * 100}>
              <ProjectCard project={project} ui={ui} featured />
            </Reveal>
          ))}
        </Row>

        {others.length > 0 && (
          <>
            <Reveal>
              <h3 className="projects__subheading">{ui.projects.others}</h3>
            </Reveal>
            <Row className="g-3">
              {others.map((project, i) => (
                <Reveal as={Col} xs={12} md={6} lg={4} key={project.id} delay={i * 100}>
                  <ProjectCard project={project} ui={ui} />
                </Reveal>
              ))}
            </Row>
          </>
        )}
      </Container>
    </section>
  )
}

export default Projects
