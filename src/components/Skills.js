import React from "react";
import styled from "styled-components";
import { skills } from "../data/portfolio";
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

const Grid = styled(Stagger)`
  display: grid;
  gap: 1.5rem;

  @media (min-width: 720px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (min-width: 1000px) {
    grid-template-columns: 1fr 1fr 1fr;
  }
`;

const Group = styled(StaggerItem)`
  padding-top: 1rem;
  border-top: 2px solid ${(p) => p.theme.ink};

  h3 {
    font-family: ${(p) => p.theme.fontDisplay};
    font-size: 1.15rem;
    letter-spacing: -0.02em;
    margin-bottom: 0.85rem;
  }
`;

const Items = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;

  span {
    padding: 0.4rem 0.7rem;
    border-radius: 999px;
    background: ${(p) => p.theme.surface};
    border: 1px solid ${(p) => p.theme.line};
    font-size: 0.86rem;
    font-weight: 550;
    color: ${(p) => p.theme.ink};
    transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;

    &:hover {
      background: ${(p) => p.theme.accentSoft};
      border-color: transparent;
      transform: translateY(-2px);
    }
  }
`;

const Skills = () => (
  <Section id="skills">
    <Frame>
      <SectionHeading
        label="Skills"
        title="The toolbox behind the delivery."
        subtitle="Languages, frameworks, data stores, and the DevOps layer that turns code into dependable releases."
      />
      <Grid stagger={0.1} amount={0.12}>
        {skills.map((group) => (
          <Group key={group.title} variant="up">
            <h3>{group.title}</h3>
            <Items>
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </Items>
          </Group>
        ))}
      </Grid>
    </Frame>
  </Section>
);

export default Skills;
