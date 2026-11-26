import React from "react";
import styled from "styled-components";
import { projects } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import { Stagger, StaggerItem } from "./Reveal";

const Section = styled.section`
  position: relative;
  z-index: 1;
  padding: 5rem 1.25rem;
`;

const Frame = styled.div`
  max-width: ${(p) => p.theme.max};
  margin: 0 auto;
`;

const Featured = styled(Stagger)`
  display: grid;
  gap: 1.25rem;
  margin-bottom: 2rem;

  @media (min-width: 900px) {
    grid-template-columns: 1.15fr 0.85fr;
    grid-template-rows: auto auto;
  }
`;

const FeaturedCard = styled(StaggerItem)`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 280px;
  padding: 1.6rem;
  border-radius: ${(p) => p.theme.radius};
  background: ${(p) => p.theme.ink};
  color: #f4f7fb;
  position: relative;
  overflow: hidden;
  cursor: ${(p) => (p.$clickable ? "pointer" : "default")};

  &::before {
    content: "";
    position: absolute;
    inset: auto -20% -40% auto;
    width: 220px;
    height: 220px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(15, 118, 110, 0.55), transparent 70%);
    transition: transform 0.45s ease;
  }

  &:hover::before {
    transform: scale(1.25) translate(-10%, -10%);
  }

  @media (min-width: 900px) {
    &:first-child {
      grid-row: span 2;
      min-height: 100%;
    }
  }
`;

const Type = styled.span`
  position: relative;
  z-index: 1;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(244, 247, 251, 0.65);
`;

const Title = styled.h3`
  position: relative;
  z-index: 1;
  font-family: ${(p) => p.theme.fontDisplay};
  font-size: clamp(1.5rem, 2.5vw, 2rem);
  letter-spacing: -0.035em;
  margin: 0.85rem 0 0.75rem;
`;

const Desc = styled.p`
  position: relative;
  z-index: 1;
  color: rgba(244, 247, 251, 0.78);
  line-height: 1.6;
  margin-bottom: 1rem;
`;

const Points = styled.ul`
  position: relative;
  z-index: 1;
  display: grid;
  gap: 0.45rem;
  margin-bottom: 1.25rem;

  li {
    font-size: 0.92rem;
    color: rgba(244, 247, 251, 0.82);
    padding-left: 0.85rem;
    position: relative;

    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 0.5em;
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: #5eead4;
    }
  }
`;

const Tags = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: auto;

  span {
    padding: 0.28rem 0.6rem;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.18);
    font-size: 0.75rem;
    font-weight: 600;
    color: rgba(244, 247, 251, 0.88);
  }
`;

const LinkHint = styled.span`
  position: relative;
  z-index: 1;
  display: inline-flex;
  margin-top: 1rem;
  font-size: 0.85rem;
  font-weight: 650;
  color: #5eead4;
`;

const More = styled(Stagger)`
  display: grid;
  gap: 0.85rem;

  @media (min-width: 720px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const MoreItem = styled(StaggerItem)`
  display: block;
  padding: 1.25rem 0;
  border-top: 1px solid ${(p) => p.theme.line};
  transition: color 0.2s ease;

  .row {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    align-items: baseline;
    margin-bottom: 0.45rem;
  }

  h4 {
    font-family: ${(p) => p.theme.fontDisplay};
    font-size: 1.15rem;
    letter-spacing: -0.02em;
  }

  .type {
    font-size: 0.78rem;
    color: ${(p) => p.theme.accent};
    font-weight: 650;
    white-space: nowrap;
  }

  p {
    color: ${(p) => p.theme.muted};
    line-height: 1.55;
    font-size: 0.95rem;
  }

  &:hover h4 {
    color: ${(p) => p.theme.accentStrong};
  }
`;

const featured = projects.filter((p) => p.featured);
const rest = projects.filter((p) => !p.featured);

const openProject = (project) => {
  const href = project.url || project.github;
  if (href) window.open(href, "_blank", "noopener,noreferrer");
};

const Projects = () => (
  <Section id="work">
    <Frame>
      <SectionHeading
        label="Selected work"
        title="Freelance products & shipped builds."
        subtitle="Live client platforms like Ejaz and Tile Health, plus personal systems that stretch IoT, realtime data, and product UX."
      />

      <Featured stagger={0.12} amount={0.15}>
        {featured.map((project) => {
          const href = project.url || project.github;
          return (
            <FeaturedCard
              key={project.id}
              variant="scale"
              $clickable={Boolean(href)}
              role={href ? "link" : undefined}
              tabIndex={href ? 0 : undefined}
              onClick={() => openProject(project)}
              onKeyDown={(e) => {
                if (href && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  openProject(project);
                }
              }}
              whileHover={href ? { y: -6 } : undefined}
            >
              <div>
                <Type>{project.type}</Type>
                <Title>{project.name}</Title>
                <Desc>{project.description}</Desc>
                {project.points ? (
                  <Points>
                    {project.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </Points>
                ) : null}
              </div>
              <div>
                <Tags>
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </Tags>
                {href ? <LinkHint>Open project →</LinkHint> : null}
              </div>
            </FeaturedCard>
          );
        })}
      </Featured>

      <More stagger={0.08}>
        {rest.map((project) => {
          const href = project.url || project.github;
          return (
            <MoreItem
              key={project.id}
              as={href ? "a" : "div"}
              href={href}
              target={href ? "_blank" : undefined}
              rel={href ? "noreferrer" : undefined}
              variant="up"
            >
              <div className="row">
                <h4>{project.name}</h4>
                <span className="type">{project.type}</span>
              </div>
              <p>{project.description}</p>
            </MoreItem>
          );
        })}
      </More>
    </Frame>
  </Section>
);

export default Projects;
