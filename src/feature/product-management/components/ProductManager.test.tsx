/* eslint-disable @typescript-eslint/no-explicit-any */

import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { ProductManager } from "./ProductManager";

// ✅ mock child components
jest.mock("./ProductSubmitForm", () => ({
  ProductSubmitForm: ({ onSubmit }: any) => (
    <button
      onClick={() =>
        onSubmit({
          name: "SP1",
          price: "1000",
          image: null,
        })
      }
    >
      Submit
    </button>
  ),
}));

jest.mock("./ProductList", () => ({
  ProductList: ({ customAttributes }: any) => (
    <div>
      {customAttributes.productlist.items.map((i: any, idx: number) => (
        <div key={idx}>
          {i.name} - {i.price}
        </div>
      ))}
    </div>
  ),
}));

describe("ProductManager", () => {
  const formFields = [
    { name: "name", label: "Tên", type: "text" as const },
    { name: "price", label: "Giá", type: "number" as const },
    { name: "image", label: "Ảnh", type: "file_upload" as const },
  ];

  beforeEach(() => {
    localStorage.clear();
  });

  // ✅ 1. render initial items
  it("should render initial items", () => {
    render(
      <ProductManager
        formFields={formFields}
        initialItems={[{ name: "Init", price: 500, imageSrc: "" }]}
      />
    );

    expect(screen.getByText("Init - 500")).toBeInTheDocument();
  });

  // ✅ 2. add new item when submit
  it("should add new item on submit", async () => {
    render(<ProductManager formFields={formFields} />);

    fireEvent.click(screen.getByText("Submit"));

    await waitFor(() => {
      expect(screen.getByText("SP1 - 1000")).toBeInTheDocument();
    });
  });

  // ✅ 3. save to localStorage
  it("should save item to localStorage", async () => {
    render(<ProductManager formFields={formFields} />);

    fireEvent.click(screen.getByText("Submit"));

    await waitFor(() => {
      const stored = JSON.parse(localStorage.getItem("product_local_items") || "[]");
      expect(stored.length).toBe(1);
      expect(stored[0].name).toBe("SP1");
    });
  });

  // ✅ 4. load from localStorage
  it("should load items from localStorage", () => {
    localStorage.setItem(
      "product_local_items",
      JSON.stringify([{ name: "Stored", price: 999, imageSrc: "" }])
    );

    render(<ProductManager formFields={formFields} />);

    expect(screen.getByText("Stored - 999")).toBeInTheDocument();
  });

  // ✅ 5. merge local + initial items
  it("should merge local and initial items", async () => {
    render(
      <ProductManager
        formFields={formFields}
        initialItems={[{ name: "Init", price: 500, imageSrc: "" }]}
      />
    );

    fireEvent.click(screen.getByText("Submit"));

    await waitFor(() => {
      expect(screen.getByText("SP1 - 1000")).toBeInTheDocument();
      expect(screen.getByText("Init - 500")).toBeInTheDocument();
    });
  });
});