import { Box } from "@mui/material"
import { ProductItem } from "./ProductItem";

type CustomAttributes = {
  productlist: {
    items: { name: string; price: number; imageSrc: string }[];
  }
}

type ProductListProps = {
  customAttributes?: CustomAttributes;
}

export const ProductList = ({ customAttributes }: ProductListProps) => {
  const items = customAttributes?.productlist?.items;

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "12px",
        p: "16px",
      }}
    >
      {items?.map((i, index) => (
        <ProductItem
          key={index}
          name={i.name}
          price={i.price}
          imgSrc={i.imageSrc}
        />
      ))}
    </Box>
  )
}