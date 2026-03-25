/* eslint-disable @typescript-eslint/no-explicit-any */

import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { ProductSubmitForm, type FormFieldConfig } from "./ProductSubmitForm";

// ✅ mock toast
jest.mock("react-toastify", () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

// ✅ mock FileUploadField (không cần test ở đây)
jest.mock("./FileUploadField", () => ({
  FileUploadField: () => <div>FileUpload</div>,
}));

describe("ProductSubmitForm", () => {
  const mockForm: FormFieldConfig[] = [
    {
      name: "productName",
      label: "Tên",
      type: "text",
      required: true,
      maxLength: 10,
    },
    {
      name: "price",
      label: "Giá",
      type: "number",
      required: true,
      minValue: 10,
      maxValue: 10000,
    },
  ];

  // ✅ 1. render field
  it("should render all fields from config", () => {
    render(<ProductSubmitForm form={mockForm} button={{ text: "Submit" }} />);

    expect(screen.getByLabelText("Tên")).toBeInTheDocument();
    expect(screen.getByLabelText("Giá")).toBeInTheDocument();
  });

  // ✅ 2. validate required
  it("should show error when required field is empty", async () => {
    render(<ProductSubmitForm form={mockForm} button={{ text: "Submit" }} />);

    fireEvent.click(screen.getByText("Submit"));

    expect(await screen.findAllByText(/là bắt buộc/)).toHaveLength(2);
  });

  // ✅ 3. validate number min
  it("should validate min value for number field", async () => {
    render(<ProductSubmitForm form={mockForm} button={{ text: "Submit" }} />);

    fireEvent.change(screen.getByLabelText("Giá"), {
      target: { value: 1 },
    });

    fireEvent.click(screen.getByText("Submit"));

    expect(await screen.findByText(/Tối thiểu/)).toBeInTheDocument();
  });

  // ✅ 4. submit thành công
  it("should call onSubmit with valid data", async () => {
    const onSubmit = jest.fn();

    render(
      <ProductSubmitForm
        form={mockForm}
        button={{ text: "Submit" }}
        onSubmit={onSubmit}
      />
    );

    fireEvent.change(screen.getByLabelText("Tên"), {
      target: { value: "SP1" },
    });

    fireEvent.change(screen.getByLabelText("Giá"), {
      target: { value: 1000 },
    });

    fireEvent.click(screen.getByText("Submit"));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        productName: "SP1",
        price: "1000", // react-hook-form trả string
      });
    });
  });

  // ✅ 5. không submit khi invalid
  it("should not call onSubmit when form is invalid", async () => {
    const onSubmit = jest.fn();

    render(
      <ProductSubmitForm
        form={mockForm}
        button={{ text: "Submit" }}
        onSubmit={onSubmit}
      />
    );

    fireEvent.click(screen.getByText("Submit"));

    await waitFor(() => {
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });
});