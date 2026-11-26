import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks, profile } from "../data/portfolio";

const Bar = styled(motion.header)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 40;
  padding: 0.9rem 1.25rem;
  transition: background 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease;
  background: ${(p) =>
    p.$scrolled ? "rgba(232, 232, 238, 0.9)" : "transparent"};
  border-bottom: 1px solid
    ${(p) => (p.$scrolled ? "rgba(11, 18, 32, 0.08)" : "transparent")};
  backdrop-filter: ${(p) => (p.$scrolled ? "blur(14px)" : "none")};
`;

const Inner = styled.div`
  max-width: ${(p) => p.theme.max};
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;

const Brand = styled.a`
  font-family: ${(p) => p.theme.fontDisplay};
  font-weight: 700;
  font-size: 1.05rem;
  letter-spacing: -0.03em;
  color: ${(p) => p.theme.ink};

  span {
    color: ${(p) => p.theme.accent};
  }
`;

const Links = styled.nav`
  display: none;
  align-items: center;
  gap: 0.35rem;

  @media (min-width: 900px) {
    display: flex;
  }
`;

const NavItem = styled.a`
  padding: 0.45rem 0.75rem;
  border-radius: 999px;
  font-size: 0.92rem;
  color: ${(p) => p.theme.muted};
  transition: color 0.2s ease, background 0.2s ease;

  &:hover,
  &[data-active="true"] {
    color: ${(p) => p.theme.ink};
    background: ${(p) => p.theme.accentSoft};
  }
`;

const Cta = styled.a`
  display: none;
  padding: 0.55rem 1rem;
  border-radius: 999px;
  background: ${(p) => p.theme.ink};
  color: #fff;
  font-size: 0.88rem;
  font-weight: 600;
  transition: transform 0.2s ease, background 0.2s ease;

  &:hover {
    background: ${(p) => p.theme.accentStrong};
    transform: translateY(-1px);
  }

  @media (min-width: 900px) {
    display: inline-flex;
  }
`;

const Burger = styled.button`
  width: 42px;
  height: 42px;
  border: 1px solid ${(p) => p.theme.line};
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.7);
  display: grid;
  place-items: center;
  cursor: pointer;

  @media (min-width: 900px) {
    display: none;
  }

  span {
    display: block;
    width: 16px;
    height: 1.5px;
    background: ${(p) => p.theme.ink};
    position: relative;
  }

  span::before,
  span::after {
    content: "";
    position: absolute;
    left: 0;
    width: 16px;
    height: 1.5px;
    background: ${(p) => p.theme.ink};
  }

  span::before {
    top: -5px;
  }
  span::after {
    top: 5px;
  }
`;

const Drawer = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 39;
  background: rgba(11, 18, 32, 0.35);
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: flex-end;
`;

const Panel = styled(motion.aside)`
  width: min(82vw, 320px);
  height: 100%;
  background: ${(p) => p.theme.surfaceSolid};
  padding: 5.5rem 1.5rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  border-left: 1px solid ${(p) => p.theme.line};
`;

const DrawerLink = styled.a`
  padding: 0.9rem 0.75rem;
  border-radius: 12px;
  font-family: ${(p) => p.theme.fontDisplay};
  font-size: 1.15rem;
  font-weight: 600;

  &:hover {
    background: ${(p) => p.theme.accentSoft};
  }
`;

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = navLinks
        .map((l) => document.getElementById(l.id))
        .filter(Boolean);
      const y = window.scrollY + 120;
      let current = "";
      sections.forEach((sec) => {
        if (sec.offsetTop <= y) current = sec.id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <Bar $scrolled={scrolled}>
        <Inner>
          <Brand href="#top">
            Abdelrahman<span>.</span>
          </Brand>
          <Links>
            {navLinks.map((link) => (
              <NavItem
                key={link.id}
                href={`#${link.id}`}
                data-active={active === link.id}
              >
                {link.label}
              </NavItem>
            ))}
          </Links>
          <Cta href={profile.cv} target="_blank" rel="noreferrer">
            Download CV
          </Cta>
          <Burger aria-label="Open menu" onClick={() => setOpen(true)}>
            <span />
          </Burger>
        </Inner>
      </Bar>

      <AnimatePresence>
        {open && (
          <Drawer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <Panel
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
            >
              {navLinks.map((link) => (
                <DrawerLink
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </DrawerLink>
              ))}
              <DrawerLink href={profile.cv} target="_blank" rel="noreferrer">
                Download CV
              </DrawerLink>
            </Panel>
          </Drawer>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
