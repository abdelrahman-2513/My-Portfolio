import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    padding: 0;
    overflow-x: hidden;
    font-family: ${(p) => p.theme.fontBody};
    color: ${(p) => p.theme.ink};
    background: ${(p) => p.theme.body};
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  ::selection {
    background: ${(p) => p.theme.accentSoft};
    color: ${(p) => p.theme.ink};
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button {
    font: inherit;
  }

  img {
    max-width: 100%;
    display: block;
  }

  ul {
    list-style: none;
  }
`;

export default GlobalStyle;
