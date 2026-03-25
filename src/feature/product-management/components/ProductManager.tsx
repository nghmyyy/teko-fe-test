import { useState } from "react";
import { Box } from "@mui/material";
import { ProductList } from "./ProductList";
import { ProductSubmitForm, type ProductFormData, type FormFieldConfig } from "./ProductSubmitForm";

type ProductItem = {
  name: string;
  price: number;
  imageSrc: string;
};

type ProductManagerProps = {
  formFields: FormFieldConfig[];
  buttonText?: string;
  initialItems?: ProductItem[];
};

const LOCAL_STORAGE_KEY = "product_local_items";

function loadFromStorage(): ProductItem[] {
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveToStorage(items: ProductItem[]) {
  try {
    const serializable = items.map(({ name, price }) => ({ name, price, imageSrc: "" }));
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(serializable));
  } catch(error) {
    console.log(error);
  }
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("Không đọc được file"));
    reader.readAsDataURL(file);
  });
}

export const ProductManager = ({ formFields, buttonText, initialItems = [] }: ProductManagerProps) => {
  const [localItems, setLocalItems] = useState<ProductItem[]>(loadFromStorage);

  const [inMemoryImages, setInMemoryImages] = useState<Record<number, string>>({});

  const handleSubmit = async (data: ProductFormData) => {
    const nameField  = formFields.find((f) => f.type === "text")?.name        ?? "name";
    const priceField = formFields.find((f) => f.type === "number")?.name      ?? "price";
    const imageField = formFields.find((f) => f.type === "file_upload")?.name ?? "imageSrc";

    const file = data[imageField] as File | null;

    let imageUrl = "";
    if (file) {
      try {
        imageUrl = await fileToBase64(file);
      } catch {
        imageUrl = "";
      }
    }

    const newItem: ProductItem = {
      name: data[nameField] as string,
      price: Number(data[priceField]),
      imageSrc: "", 
    };

    setLocalItems((prev) => {
      const next = [newItem, ...prev];
      saveToStorage(next);
      return next;
    });

    if (imageUrl) {
      setInMemoryImages((prev) => {
        const shifted: Record<number, string> = {};
        Object.entries(prev).forEach(([k, v]) => {
          shifted[Number(k) + 1] = v;
        });
        shifted[0] = imageUrl;
        return shifted;
      });
    }
  };

  const localItemsWithImages = localItems.map((item, index) => ({
    ...item,
    imageSrc: inMemoryImages[index] ?? item.imageSrc,
  }));

  const mergedItems = [...localItemsWithImages, ...initialItems];

  return (
    <Box>
      <ProductSubmitForm
        form={formFields}
        button={{ text: buttonText }}
        onSubmit={handleSubmit}
      />

      <ProductList
        customAttributes={{
          productlist: { items: mergedItems },
        }}
      />
    </Box>
  );
};