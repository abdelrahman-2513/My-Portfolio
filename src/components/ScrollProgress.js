import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { motion, useReducedMotion } from "framer-motion";

const Bar = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  height: 3px;
  z-index: 50;
  background: linear-gradient(90deg, #0f766e, #2563eb);
  transform-origin: left center;
`;

const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (reduce) return null;

  return <Bar style={{ scaleX: progress }} />;
};

export default ScrollProgress;
