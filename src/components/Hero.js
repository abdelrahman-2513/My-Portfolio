import React, { useRef } from "react";
import styled from "styled-components";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { profile } from "../data/portfolio";

/* Exact cool studio grey sampled from the portrait backdrop */
const STUDIO = "#e8e8ee";

const rise = {
  hidden: { opacity: 0, y: 22 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 + i * 0.08,
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const Section = styled.section`
  position: relative;
  z-index: 2;
  min-height: 100vh;
  min-height: 100svh;
  display: grid;
  overflow: hidden;
  background: ${STUDIO};

  @media (min-width: 960px) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 0.9fr);
  }
`;

const Copy = styled(motion.div)`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 6rem 1.4rem 2.5rem;
  min-width: 0;
  background: ${STUDIO};

  @media (min-width: 960px) {
    padding: 7rem clamp(1.75rem, 4.5vw, 4rem) 4rem;
  }
`;

const Eyebrow = styled(motion.p)`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  width: fit-content;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${(p) => p.theme.accentStrong};
  margin-bottom: 1.25rem;

  &::before {
    content: "";
    width: 1.5rem;
    height: 1px;
    background: ${(p) => p.theme.accentStrong};
  }
`;

const Name = styled(motion.h1)`
  font-family: ${(p) => p.theme.fontDisplay};
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 0.96;
  font-size: clamp(2.45rem, 4.8vw, 3.85rem);
  color: ${(p) => p.theme.ink};
  margin-bottom: 0.95rem;

  span {
    display: block;
  }
`;

const Role = styled(motion.p)`
  font-family: ${(p) => p.theme.fontDisplay};
  font-weight: 600;
  font-size: clamp(1.05rem, 2vw, 1.28rem);
  letter-spacing: -0.02em;
  color: ${(p) => p.theme.ink};
  margin-bottom: 1rem;
`;

const Lead = styled(motion.p)`
  max-width: 33rem;
  color: ${(p) => p.theme.muted};
  font-size: clamp(0.98rem, 1.4vw, 1.08rem);
  line-height: 1.7;
  margin-bottom: 1.9rem;
`;

const Actions = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

const Primary = styled(motion.a)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.95rem 1.35rem;
  border-radius: 999px;
  background: ${(p) => p.theme.ink};
  color: #fff;
  font-weight: 700;
`;

const Secondary = styled(motion.a)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.95rem 1.35rem;
  border-radius: 999px;
  border: 1px solid rgba(11, 18, 32, 0.14);
  background: #fff;
  font-weight: 650;
  color: ${(p) => p.theme.ink};
`;

const Visual = styled.div`
  position: relative;
  min-height: 48vh;
  background: ${STUDIO};
  order: -1;

  @media (min-width: 960px) {
    order: 0;
    min-height: 100%;
  }
`;

const Photo = styled(motion.div)`
  position: absolute;
  inset: 0;
  background: ${STUDIO};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 62% 8%;
  }

  /* Feather with the exact studio hex so the column seam disappears */
  &::after {
    content: "";
    position: absolute;
    inset: 0 auto 0 0;
    width: 96px;
    pointer-events: none;
    background: linear-gradient(
      90deg,
      ${STUDIO} 0%,
      rgba(232, 232, 238, 0.92) 28%,
      rgba(232, 232, 238, 0.45) 62%,
      transparent 100%
    );

    @media (max-width: 959px) {
      width: 100%;
      height: 72px;
      inset: auto 0 0 0;
      background: linear-gradient(
        180deg,
        transparent 0%,
        rgba(232, 232, 238, 0.55) 45%,
        ${STUDIO} 100%
      );
    }
  }
`;

const Hero = () => {
  const sectionRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", reduce ? "0%" : "12%"]
  );
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -24]);

  return (
    <Section id="top" ref={sectionRef} data-theme="studio">
      <Copy style={{ y: copyY }}>
        <Eyebrow custom={0} variants={rise} initial="hidden" animate="show">
          Available for senior roles & freelance
        </Eyebrow>
        <Name custom={1} variants={rise} initial="hidden" animate="show">
          <span>Abdelrahman</span>
          <span>Hassan</span>
        </Name>
        <Role custom={2} variants={rise} initial="hidden" animate="show">
          {profile.title}
        </Role>
        <Lead custom={3} variants={rise} initial="hidden" animate="show">
          {profile.tagline}
        </Lead>
        <Actions custom={4} variants={rise} initial="hidden" animate="show">
          <Primary
            href="#work"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            View selected work
          </Primary>
          <Secondary
            href={`mailto:${profile.email}`}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Say hello
          </Secondary>
        </Actions>
      </Copy>

      <Visual>
        <Photo
          style={{ y: imageY }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.15 }}
        >
          <img
            src={profile.photo}
            alt={`${profile.name} — professional portrait`}
          />
        </Photo>
      </Visual>
    </Section>
  );
};

export default Hero;
