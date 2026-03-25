import { useEffect, useMemo, useState } from "react";
import { getProducts } from "../service/ProductSevice";
import { TitleComponent } from "../../../components/TitleComponent";
import { ProductSubmitForm, type FormFieldConfig } from "../components/ProductSubmitForm";
import { ProductList } from "../components/ProductList";
import { Box } from "@mui/material";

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
    <Box
      sx={{
        minHeight: "100vh",
        pt: 2
      }}
    >
        <TitleComponent customAttributes={labelAttrs} />
    
        {/* Form section */}
        {formAttrs && (
          <Box
            sx={{
              bgcolor: "#fff",
              borderRadius: "16px",
              border: "1px solid #ebebeb",
              overflow: "hidden",
            }}
          >
            <Box sx={{ px: 3, py: 3 }}>
              <ProductSubmitForm
                form={formAttrs.form}
                button={{ text: buttonAttrs?.button?.text }}
              />
            </Box>
          </Box>
        )}

        {/* List section */}
        {listAttrs && (
          <Box>
            <ProductList customAttributes={listAttrs} />
          </Box>
        )}
      </Box>
  );
};