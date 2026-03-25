import { useEffect, useMemo, useState } from "react";
import { getProducts } from "../service/ProductSevice";
import { TitleComponent } from "../../../components/TitleComponent";
import { type FormFieldConfig } from "../components/ProductSubmitForm";
import { Box } from "@mui/material";
import { ProductManager } from "../components/ProductManager";

interface Product {
  type: string;
  customAttributes?: object;
}

type ButtonAttributes = { button: { text?: string } };
type FormAttributes = { form: FormFieldConfig[]; button: { text?: string } };
type ListAttributes = {
  productlist: {
    items: { name: string; price: number; imageSrc: string }[];
  };
};

export const ProductManagement = () => {
  const [data, setData] = useState<Product[]>([]);

  useEffect(() => {
    getProducts().then((res) => setData(res?.data));
  }, []);

  const dataMap = useMemo(() => {
    return Object.fromEntries(
      data.map((item) => [item.type, item.customAttributes])
    );
  }, [data]);

  const labelAttrs = dataMap["Label"];
  const buttonAttrs = dataMap["Button"] as ButtonAttributes | undefined;
  const formAttrs = dataMap["ProductSubmitForm"] as FormAttributes | undefined;
  const listAttrs = dataMap["ProductList"] as ListAttributes | undefined;

  return (
    <Box sx={{ minHeight: "100vh", width: "100%", pt: 2 }}>
      <TitleComponent customAttributes={labelAttrs} />

      {formAttrs && (
        <ProductManager
          formFields={formAttrs.form}
          buttonText={buttonAttrs?.button?.text}
          initialItems={listAttrs?.productlist?.items}
        />
      )}
    </Box>
  );
};