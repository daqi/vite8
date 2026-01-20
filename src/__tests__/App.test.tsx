import { describe, it, expect } from "vitest";
import { render } from "vitest-browser-react";
import { page } from "vitest/browser";
import App from "../App";

describe("App", () => {
  it("renders Vite + React heading", async () => {
    render(<App />);
    const heading = page.getByRole("heading", { name: "Vite + React" });
    await expect.element(heading).toBeInTheDocument();
  });

  it("renders both Vite and React logos", async () => {
    render(<App />);
    const viteLogo = page.getByAltText("Vite logo");
    const reactLogo = page.getByAltText("React logo");
    
    await expect.element(viteLogo).toBeInTheDocument();
    await expect.element(reactLogo).toBeInTheDocument();
  });

  it("renders initial count as 0", async () => {
    render(<App />);
    const button = page.getByRole("button", { name: /count is/i });
    await expect.element(button).toHaveTextContent("count is 0");
  });

  it("increments count when button is clicked", async () => {
    render(<App />);
    
    const button = page.getByRole("button", { name: /count is/i });
    await expect.element(button).toHaveTextContent("count is 0");
    
    await button.click();
    await expect.element(button).toHaveTextContent("count is 1");
    
    await button.click();
    await expect.element(button).toHaveTextContent("count is 2");
  });

  it("renders HMR edit instruction", async () => {
    render(<App />);
    const editText = page.getByText(/Edit/i);
    const codeText = page.getByText("src/App.tsx");
    
    await expect.element(editText).toBeInTheDocument();
    await expect.element(codeText).toBeInTheDocument();
  });

  it("renders documentation link text", async () => {
    render(<App />);
    const docsText = page.getByText("Click on the Vite and React logos to learn more");
    await expect.element(docsText).toBeInTheDocument();
  });

  it("Vite logo link has correct href", async () => {
    render(<App />);
    const viteLogoLink = page.getByRole("link", { name: /vite logo/i });
    await expect.element(viteLogoLink).toHaveAttribute("href", "https://vite.dev");
    await expect.element(viteLogoLink).toHaveAttribute("target", "_blank");
  });

  it("React logo link has correct href", async () => {
    render(<App />);
    const reactLogoLink = page.getByRole("link", { name: /react logo/i });
    await expect.element(reactLogoLink).toHaveAttribute("href", "https://react.dev");
    await expect.element(reactLogoLink).toHaveAttribute("target", "_blank");
  });
});
