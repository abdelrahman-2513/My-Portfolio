import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders portfolio brand name", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: /Abdelrahman Hassan/i })).toBeInTheDocument();
});
