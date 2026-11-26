import React from "react";
import styled, { keyframes } from "styled-components";

const drift = keyframes`
  0% { transform: translate3d(0, 0, 0) scale(1); }
  50% { transform: translate3d(4%, -3%, 0) scale(1.05); }
  100% { transform: translate3d(0, 0, 0) scale(1); }
`;

const Wrap = styled.div`
  pointer-events: none;
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  background:
    radial-gradient(ellipse 70% 50% at 15% 10%, rgba(15, 118, 110, 0.18), transparent 55%),
    radial-gradient(ellipse 55% 45% at 90% 20%, rgba(37, 99, 235, 0.12), transparent 50%),
    radial-gradient(ellipse 60% 50% at 70% 90%, rgba(194, 65, 12, 0.08), transparent 55%),
    linear-gradient(165deg, #f4f7fb 0%, #e8eef5 42%, #e4ebe6 100%);
`;

const Blob = styled.div`
  position: absolute;
  width: ${(p) => p.size};
  height: ${(p) => p.size};
  border-radius: 50%;
  filter: blur(60px);
  opacity: 0.55;
  background: ${(p) => p.color};
  top: ${(p) => p.top};
  left: ${(p) => p.left};
  animation: ${drift} ${(p) => p.duration} ease-in-out infinite;
`;

const Grain = styled.div`
  position: absolute;
  inset: 0;
  opacity: 0.035;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
`;

const Atmosphere = () => (
  <Wrap aria-hidden="true">
    <Blob size="42vw" top="-8%" left="-10%" color="rgba(15,118,110,0.35)" duration="18s" />
    <Blob size="36vw" top="55%" left="65%" color="rgba(37,99,235,0.22)" duration="22s" />
    <Blob size="28vw" top="70%" left="10%" color="rgba(14,165,233,0.18)" duration="16s" />
    <Grain />
  </Wrap>
);

export default Atmosphere;
