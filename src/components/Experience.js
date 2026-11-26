import React from "react";
import styled from "styled-components";
import { experience } from "../data/portfolio";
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

const List = styled(Stagger)`
  display: grid;
  gap: 0;
`;

const Item = styled(StaggerItem)`
  display: grid;
  gap: 1rem;
  padding: 1.5rem 0;
  border-bottom: 1px solid ${(p) => p.theme.line};

  @media (min-width: 860px) {
    grid-template-columns: 220px 1fr;
    gap: 2rem;
    padding: 1.85rem 0;
  }

  &:first-child {
    border-top: 1px solid ${(p) => p.theme.line};
  }
`;

const Meta = styled.div`
  .period {
    font-size: 0.86rem;
    color: ${(p) => p.theme.muted};
    margin-bottom: 0.35rem;
  }

  .type {
    font-size: 0.78rem;
    font-weight: 650;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: ${(p) => p.theme.accent};
  }
`;

const Content = styled.div`
  h3 {
    font-family: ${(p) => p.theme.fontDisplay};
    font-size: 1.35rem;
    letter-spacing: -0.03em;
    margin-bottom: 0.2rem;
  }

  .company {
    color: ${(p) => p.theme.muted};
    margin-bottom: 0.9rem;
  }

  ul {
    display: grid;
    gap: 0.55rem;
    margin-bottom: 1rem;
  }

  li {
    position: relative;
    padding-left: 1rem;
    color: ${(p) => p.theme.ink};
    line-height: 1.55;
    font-size: 0.98rem;

    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 0.55em;
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: ${(p) => p.theme.accent};
    }
  }
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;

  span {
    padding: 0.28rem 0.65rem;
    border-radius: 999px;
    background: ${(p) => p.theme.accentSoft};
    color: ${(p) => p.theme.accentStrong};
    font-size: 0.78rem;
    font-weight: 600;
  }
`;

const Experience = () => (
  <Section id="experience">
    <Frame>
      <SectionHeading
        label="Experience"
        title="Where the systems got real."
        subtitle="From aviation ERP and pharma platforms to EV charging and environmental auditing — plus pipelines that keep releases boring in the best way."
      />
      <List stagger={0.12} amount={0.12}>
        {experience.map((job) => (
          <Item key={job.id} variant="left">
            <Meta>
              <p className="period">{job.period}</p>
              <p className="type">{job.type}</p>
            </Meta>
            <Content>
              <h3>{job.role}</h3>
              <p className="company">{job.company}</p>
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <Tags>
                {job.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </Tags>
            </Content>
          </Item>
        ))}
      </List>
    </Frame>
  </Section>
);

export default Experience;
