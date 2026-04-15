import RestaurantCard from "../RestaurantCard";
import { render, screen } from "@testing-library/react";
import MOCK_DATA from "../mocks/mockData.json";
import "@testing-library/jest-dom";

describe("RestaurantCard Component Test", () => {

  test("should render restaurant card with props data", () => {
    render(<RestaurantCard resData={MOCK_DATA} />);

    const resName = screen.getByText(MOCK_DATA.info.name);
    expect(resName).toBeInTheDocument();
  });

});