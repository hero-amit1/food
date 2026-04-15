import { fireEvent, render, screen } from "@testing-library/react";
import RestaurantMenu from "../RestaurantMenu";
import Header from "../Header";
import Cart from "../Cart";
import MOCK_DATA_NAME from "../mocks/mockResMenu.json";
import { Provider } from "react-redux";
import appStore from "../../utils/appStore";
import { BrowserRouter } from "react-router-dom";
import "@testing-library/jest-dom";

// ✅ Mock fetch
beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve(MOCK_DATA_NAME),
    })
  );
});

afterEach(() => {
  jest.clearAllMocks();
});

it("should load menu, add items to cart and clear cart", async () => {
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
        <RestaurantMenu />
        <Cart />
      </Provider>
    </BrowserRouter>
  );

  // ✅ Wait for menu to load
  const accordionHeader = await screen.findByText(/Biriyani/i);
  fireEvent.click(accordionHeader);

  // ✅ Check items loaded
  const foodItems = await screen.findAllByTestId("foodItems");
  expect(foodItems.length).toBe(5);

  // ✅ Initial cart state
  expect(screen.getByText(/Cart - \(0 items\)/i)).toBeInTheDocument();

  // ✅ Add items
  const addBtns = screen.getAllByRole("button", { name: /Add \+/i });

  fireEvent.click(addBtns[0]);
  expect(screen.getByText(/Cart - \(1 items\)/i)).toBeInTheDocument();

  fireEvent.click(addBtns[1]);
  expect(screen.getByText(/Cart - \(2 items\)/i)).toBeInTheDocument();

  // ✅ Items updated in UI
  expect(screen.getAllByTestId("foodItems").length).toBeGreaterThanOrEqual(5);

  // ✅ Clear cart
  fireEvent.click(screen.getByRole("button", { name: /Clear Cart/i }));

  // ✅ Cart empty message
  expect(
    screen.getByText(/Cart is empty/i)
  ).toBeInTheDocument();
});