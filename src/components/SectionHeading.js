import React from "react";
import styled from "styled-components";
import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";

const Wrap = styled.div`
  margin-bottom: 2.25rem;

  @media (min-width: 768px) {
    margin-bottom: 2.75rem;
  }
`;

const Label = styled.p`
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${(p) => p.theme.accent};
  margin-bottom: 0.65rem;
`;

const Title = styled.h2`
  font-family: ${(p) => p.theme.fontDisplay};
  font-size: clamp(2rem, 4.5vw, 3.1rem);
  font-weight: 750;
  letter-spacing: -0.04em;
  line-height: 1.05;
  margin-bottom: 0.75rem;
`;

const Sub = styled.p`
  max-width: 36rem;
  color: ${(p) => p.theme.muted};
  font-size: 1.05rem;
  line-height: 1.6;
`;

const Rule = styled(motion.div)`
  width: 48px;
  height: 3px;
  border-radius: 999px;
  background: ${(p) => p.theme.accent};
  margin: 1rem 0 0;
  transform-origin: left center;
`;

const SectionHeading = ({ label, title, subtitle }) => {
  const reduce = useReducedMotion();

  return (
    <Wrap>
      <Reveal variant="blur" delay={0}>
        <Label>{label}</Label>
      </Reveal>
      <Reveal variant="up" delay={0.08}>
        <Title>{title}</Title>
      </Reveal>
      {subtitle ? (
        <Reveal variant="up" delay={0.16}>
          <Sub>{subtitle}</Sub>
        </Reveal>
      ) : null}
      <Rule
        initial={reduce ? false : { opacity: 0, scaleX: 0 }}
        whileInView={reduce ? undefined : { opacity: 1, scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.24 }}
      />
    </Wrap>
  );
};

export default SectionHeading;
