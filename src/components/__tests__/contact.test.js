import Contact from "../Contact";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

describe("Contact Component Test Cases", () => {

  test("should load Contact heading", () => {
    render(<Contact />);
    
    const heading = screen.getByRole("heading", { name: /contact/i });
    expect(heading).toBeInTheDocument();
  });

  test("should load message input box", () => {
    render(<Contact />);
    
    const input = screen.getByPlaceholderText(/message/i);
    expect(input).toBeInTheDocument();
  });

  test("should load submit button", () => {
    render(<Contact />);
    
    const button = screen.getByRole("button", { name: /submit/i });
    expect(button).toBeInTheDocument();
  });

  test("should have exactly 2 input boxes", () => {
    render(<Contact />);
    
    const inputBoxes = screen.getAllByRole("textbox");
    expect(inputBoxes.length).toBe(2); // ✅ correct assertion
  });

});