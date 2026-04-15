import { fireEvent, render, screen } from "@testing-library/react";
import Body from "../Body";
import MOCK_DATA from "../mocks/resMock.json";
import { BrowserRouter } from "react-router-dom";
import "@testing-library/jest-dom";

// ✅ Mock fetch
beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve(MOCK_DATA),
    })
  );
});

afterEach(() => {
  jest.clearAllMocks();
});

it("should search restaurant list for pizza text input", async () => {
  render(
    <BrowserRouter>
      <Body />
    </BrowserRouter>
  );

  // ✅ Wait for data to load
  const cardsBeforeSearch = await screen.findAllByTestId("resCard");
  expect(cardsBeforeSearch.length).toBe(8);

  // ✅ Get elements
  const searchBtn = screen.getByRole("button", { name: /search/i });
  const searchInput = screen.getByTestId("search-input");

  // ✅ Perform search
  fireEvent.change(searchInput, { target: { value: "pizza" } });
  fireEvent.click(searchBtn);

  // ✅ Assert filtered result
  const cardsAfterSearch = screen.getAllByTestId("resCard");
  expect(cardsAfterSearch.length).toBe(1);
});