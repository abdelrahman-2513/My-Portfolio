import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { profile } from "../data/portfolio";
import Reveal from "./Reveal";

const Section = styled.section`
  position: relative;
  z-index: 1;
  padding: 5rem 1.25rem 3rem;
`;

const Frame = styled.div`
  max-width: ${(p) => p.theme.max};
  margin: 0 auto;
`;

const Panel = styled(Reveal)`
  padding: 2.5rem 1.5rem;
  border-radius: 1.75rem;
  background: ${(p) => p.theme.ink};
  color: #f4f7fb;
  overflow: hidden;
  position: relative;
  transform-origin: center bottom;

  @media (min-width: 768px) {
    padding: 3.25rem;
  }

  &::after {
    content: "";
    position: absolute;
    width: 280px;
    height: 280px;
    right: -60px;
    top: -80px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(15, 118, 110, 0.55), transparent 70%);
  }
`;

const Label = styled.p`
  position: relative;
  z-index: 1;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #5eead4;
  margin-bottom: 0.85rem;
`;

const Title = styled.h2`
  position: relative;
  z-index: 1;
  font-family: ${(p) => p.theme.fontDisplay};
  font-size: clamp(2.2rem, 5vw, 3.6rem);
  letter-spacing: -0.045em;
  line-height: 1.02;
  max-width: 14ch;
  margin-bottom: 1rem;
`;

const Text = styled.p`
  position: relative;
  z-index: 1;
  max-width: 36rem;
  color: rgba(244, 247, 251, 0.72);
  line-height: 1.65;
  margin-bottom: 1.75rem;
`;

const Actions = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 2rem;
`;

const Primary = styled(motion.a)`
  display: inline-flex;
  align-items: center;
  padding: 0.95rem 1.35rem;
  border-radius: 999px;
  background: #f4f7fb;
  color: ${(p) => p.theme.ink};
  font-weight: 700;
`;

const Ghost = styled.a`
  display: inline-flex;
  align-items: center;
  padding: 0.95rem 1.35rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  font-weight: 600;
  color: #f4f7fb;
  transition: background 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
  }
`;

const Meta = styled.div`
  position: relative;
  z-index: 1;
  display: grid;
  gap: 0.85rem;

  @media (min-width: 720px) {
    grid-template-columns: repeat(3, 1fr);
  }

  a,
  p {
    color: rgba(244, 247, 251, 0.78);
    font-size: 0.95rem;
  }

  strong {
    display: block;
    color: #f4f7fb;
    font-size: 0.78rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 0.3rem;
  }
`;

const Contact = () => (
  <Section id="contact">
    <Frame>
      <Panel variant="scale" duration={0.95}>
        <Label>Contact</Label>
        <Title>Let’s build the next production win.</Title>
        <Text>
          Open to senior fullstack roles and selective freelance. Reach out for NestJS /
          React products, microservices, or CI/CD work that needs a calm owner.
        </Text>
        <Actions>
          <Primary
            href={`mailto:${profile.email}`}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Email me
          </Primary>
          <Ghost href={profile.cv} target="_blank" rel="noreferrer">
            Download CV
          </Ghost>
          <Ghost href={profile.socials.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </Ghost>
          <Ghost href={profile.socials.github} target="_blank" rel="noreferrer">
            GitHub
          </Ghost>
        </Actions>
        <Meta>
          <div>
            <strong>Email</strong>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
          <div>
            <strong>Phone</strong>
            <a href={`tel:${profile.phone}`}>{profile.phone}</a>
          </div>
          <div>
            <strong>Based in</strong>
            <p>{profile.location}</p>
          </div>
        </Meta>
      </Panel>
    </Frame>
  </Section>
);

export default Contact;
