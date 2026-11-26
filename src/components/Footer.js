import React from "react";
import styled from "styled-components";
import { profile } from "../data/portfolio";

const Wrap = styled.footer`
  position: relative;
  z-index: 1;
  padding: 1.5rem 1.25rem 2.5rem;
`;

const Inner = styled.div`
  max-width: ${(p) => p.theme.max};
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem;
  color: ${(p) => p.theme.muted};
  font-size: 0.9rem;
  border-top: 1px solid ${(p) => p.theme.line};
  padding-top: 1.25rem;

  strong {
    color: ${(p) => p.theme.ink};
    font-family: ${(p) => p.theme.fontDisplay};
  }
`;

const Footer = () => (
  <Wrap>
    <Inner>
      <p>
        <strong>{profile.name}</strong> · Senior Full Stack Developer
      </p>
      <p>© {new Date().getFullYear()} — Crafted with care.</p>
    </Inner>
  </Wrap>
);

export default Footer;
