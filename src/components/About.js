import React from "react";
import styled from "styled-components";
import { about } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal, { Stagger, StaggerItem } from "./Reveal";

const Section = styled.section`
  position: relative;
  z-index: 1;
  padding: 5rem 1.25rem;
`;

const Frame = styled.div`
  max-width: ${(p) => p.theme.max};
  margin: 0 auto;
`;

const Grid = styled.div`
  display: grid;
  gap: 2rem;

  @media (min-width: 900px) {
    grid-template-columns: 1.3fr 0.7fr;
    gap: 3rem;
    align-items: start;
  }
`;

const Lead = styled.p`
  font-family: ${(p) => p.theme.fontDisplay};
  font-size: clamp(1.35rem, 2.6vw, 1.85rem);
  font-weight: 650;
  letter-spacing: -0.03em;
  line-height: 1.3;
  margin-bottom: 1.25rem;
`;

const Body = styled.div`
  display: grid;
  gap: 1rem;

  p {
    color: ${(p) => p.theme.muted};
    line-height: 1.7;
    font-size: 1.02rem;
  }
`;

const Stats = styled(Stagger)`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.85rem;
`;

const Stat = styled(StaggerItem)`
  padding: 1.15rem 1rem;
  border-top: 2px solid ${(p) => p.theme.ink};

  strong {
    display: block;
    font-family: ${(p) => p.theme.fontDisplay};
    font-size: 1.55rem;
    letter-spacing: -0.03em;
    margin-bottom: 0.25rem;
  }

  span {
    color: ${(p) => p.theme.muted};
    font-size: 0.88rem;
  }
`;

const About = () => (
  <Section id="about">
    <Frame>
      <SectionHeading
        label="About"
        title="Engineering products that feel sharp and ship clean."
        subtitle="Backend-heavy fullstack work with a product eye — and delivery habits that hold up in real teams."
      />
      <Grid>
        <Reveal variant="left" delay={0.05}>
          <Lead>{about.lead}</Lead>
          <Body>
            {about.body.map((p, i) => (
              <Reveal key={p.slice(0, 24)} variant="up" delay={0.08 + i * 0.08}>
                <p>{p}</p>
              </Reveal>
            ))}
          </Body>
        </Reveal>
        <Stats stagger={0.1} delay={0.12}>
          {about.highlights.map((item) => (
            <Stat key={item.label} variant="scale">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </Stat>
          ))}
        </Stats>
      </Grid>
    </Frame>
  </Section>
);

export default About;
