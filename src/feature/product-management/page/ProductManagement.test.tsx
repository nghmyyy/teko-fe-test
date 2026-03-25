import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { ProductManagement } from "./ProductManagement";
import * as api from "../service/ProductSevice";

/* eslint-disable @typescript-eslint/no-explicit-any */
// 👇 mock child để focus test logic parent
jest.mock("../service/ProductSevice", () => ({
  getProducts: jest.fn()
}));
jest.mock("../components/ProductManager", () => ({
  ProductManager: ({ buttonText }: any) => (
    <div>ProductManager - {buttonText}</div>
  ),
}));

jest.mock("../../../components/TitleComponent", () => ({
  TitleComponent: ({ customAttributes }: any) => (
    <div>{customAttributes?.label?.text}</div>
  ),
}));
describe("ProductManagement", () => {
  const mockData = {
    data: [
      {
        type: "Label",
        customAttributes: {
          label: { text: "Quản lý sản phẩm" },
        },
      },
      {
        type: "Button",
        customAttributes: {
          button: { text: "Tạo sản phẩm" },
        },
      },
      {
        type: "ProductSubmitForm",
        customAttributes: {
          form: [
            { name: "productName", label: "Tên", type: "text" },
          ],
        },
      },
      {
        type: "ProductList",
        customAttributes: {
          productlist: {
            items: [{ name: "SP1", price: 1000, imageSrc: "" }],
          },
        },
      },
    ],
  };

  beforeEach(() => {
    jest.spyOn(api, "getProducts").mockResolvedValue(mockData as any);
  });

  // ✅ 1. render title từ API
  it("should render title from API", async () => {
    render(<ProductManagement />);

    expect(await screen.findByText("Quản lý sản phẩm")).toBeInTheDocument();
  });

  // ✅ 2. gọi API khi mount
  it("should call getProducts on mount", async () => {
    render(<ProductManagement />);

    await waitFor(() => {
      expect(api.getProducts).toHaveBeenCalled();
    });
  });

  // ✅ 3. render ProductManager khi có formAttrs
  it("should render ProductManager when form exists", async () => {
    render(<ProductManagement />);

    expect(await screen.findByText(/ProductManager/)).toBeInTheDocument();
  });

  // ✅ 4. truyền đúng button text xuống ProductManager
  it("should pass correct button text to ProductManager", async () => {
    render(<ProductManagement />);

    expect(await screen.findByText("ProductManager - Tạo sản phẩm")).toBeInTheDocument();
  });

  // ✅ 5. không render ProductManager nếu không có form
  it("should not render ProductManager when form is missing", async () => {
    jest.spyOn(api, "getProducts").mockResolvedValue({
      data: [
        {
          type: "Label",
          customAttributes: {
            label: { text: "Quản lý sản phẩm" },
          },
        },
      ],
    } as any);

    render(<ProductManagement />);

    await waitFor(() => {
      expect(screen.queryByText(/ProductManager/)).not.toBeInTheDocument();
    });
  });
});
