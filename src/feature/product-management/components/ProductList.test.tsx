/* eslint-disable @typescript-eslint/no-explicit-any */

import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { ProductList } from "./ProductList";

// ✅ mock ProductItem để focus logic list
jest.mock("./ProductItem", () => ({
  ProductItem: ({ name, price }: any) => (
    <div>
      {name} - {price}
    </div>
  ),
}));

describe("ProductList", () => {
  const mockData = {
    productlist: {
      items: [
        { name: "B", price: 200, imageSrc: "" },
        { name: "A", price: 100, imageSrc: "" },
        { name: "C", price: 300, imageSrc: "" },
      ],
    },
  };

  // ✅ 1. render list
  it("should render product list", () => {
    render(<ProductList customAttributes={mockData} />);

    expect(screen.getByText("B - 200")).toBeInTheDocument();
    expect(screen.getByText("A - 100")).toBeInTheDocument();
    expect(screen.getByText("C - 300")).toBeInTheDocument();
  });

  // ✅ 2. search khi nhấn Enter
  it("should filter products when pressing Enter", () => {
    render(<ProductList customAttributes={mockData} />);

    const input = screen.getByPlaceholderText("Tìm kiếm...");

    fireEvent.change(input, { target: { value: "A" } });
    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });

    expect(screen.getByText("A - 100")).toBeInTheDocument();
    expect(screen.queryByText("B - 200")).not.toBeInTheDocument();
  });

  // ✅ 3. sort theo tên A → Z
  it("should sort products by name ascending", () => {
  render(<ProductList customAttributes={mockData} />);

  const select = screen.getByRole("combobox");

  fireEvent.mouseDown(select);
  fireEvent.click(screen.getByText("Tên: A → Z"));

  const items = screen.getAllByText(/- \d+/);

  expect(items[0]).toHaveTextContent("A - 100");
  expect(items[1]).toHaveTextContent("B - 200");
  expect(items[2]).toHaveTextContent("C - 300");
});

  // ✅ 4. sort theo giá giảm dần
  it("should sort products by price descending", () => {
  render(<ProductList customAttributes={mockData} />);

  const select = screen.getByRole("combobox");

  fireEvent.mouseDown(select);
  fireEvent.click(screen.getByText("Giá: Cao → Thấp"));

  const items = screen.getAllByText(/- \d+/);

  expect(items[0]).toHaveTextContent("C - 300");
  expect(items[1]).toHaveTextContent("B - 200");
  expect(items[2]).toHaveTextContent("A - 100");
});

  // ✅ 5. empty state khi không có kết quả
  it("should show empty message when no products found", () => {
    render(<ProductList customAttributes={mockData} />);

    const input = screen.getByPlaceholderText("Tìm kiếm...");

    fireEvent.change(input, { target: { value: "XYZ" } });
    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });

    expect(
      screen.getByText("Không tìm thấy sản phẩm nào.")
    ).toBeInTheDocument();
  });
});