import React from "react";
import styled from "styled-components";
import { testimonials } from "../data/portfolio";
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

const Track = styled(Stagger)`
  display: grid;
  gap: 1rem;

  @media (min-width: 820px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const Quote = styled(StaggerItem)`
  padding: 1.4rem 0;
  border-top: 1px solid ${(p) => p.theme.line};

  blockquote {
    font-family: ${(p) => p.theme.fontDisplay};
    font-size: clamp(1.05rem, 1.8vw, 1.2rem);
    letter-spacing: -0.02em;
    line-height: 1.45;
    margin-bottom: 1rem;
  }

  footer {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    align-items: baseline;
    color: ${(p) => p.theme.muted};
    font-size: 0.9rem;
  }

  .stars {
    color: ${(p) => p.theme.accent};
    font-weight: 700;
  }
`;

const Testimonials = () => (
  <Section id="feedback">
    <Frame>
      <SectionHeading
        label="Feedback"
        title="Clients who came back for more."
        subtitle="Real reviews from freelance delivery on Fiverr and Upwork — clear communication, sharp execution, on-time handoff."
      />
      <Track stagger={0.1} amount={0.15}>
        {testimonials.map((item) => (
          <Quote key={`${item.id}-${item.name}`} variant="blur">
            <blockquote>“{item.text}”</blockquote>
            <footer>
              <span>
                {item.name} · {item.source}
              </span>
              <span className="stars">{item.stars.toFixed(1)}</span>
            </footer>
          </Quote>
        ))}
      </Track>
    </Frame>
  </Section>
);

export default Testimonials;
