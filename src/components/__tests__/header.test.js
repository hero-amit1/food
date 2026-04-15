import { render, screen } from "@testing-library/react";
import Header from "../Header";
import { Provider } from "react-redux";
import appStore from "../../utilis/appStore";
import { BrowserRouter } from "react-router-dom";
import "@testing-library/jest-dom";

// ✅ reusable render function
const renderHeader = () => {
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>
  );
};

describe("Header Component Test Cases", () => {

  test("should render Login button", () => {
    renderHeader();

    const loginBtn = screen.getByRole("button", { name: /login/i });
    expect(loginBtn).toBeInTheDocument();
  });

  test("should render Cart with 0 items", () => {
    renderHeader();

    const cartItems = screen.getByText(/Cart.*0 items/i);
    expect(cartItems).toBeInTheDocument();
  });

  test("should render Cart section", () => {
    renderHeader();

    const cartItems = screen.getByText(/Cart/i);
    expect(cartItems).toBeInTheDocument();
  });

});