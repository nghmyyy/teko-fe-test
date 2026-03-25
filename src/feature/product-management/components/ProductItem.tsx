import { Box, Typography } from "@mui/material"

type ProductItemProps = {
  name: string;
  price: number;
  imgSrc: string;
}

export const ProductItem = ({ name, price, imgSrc }: ProductItemProps) => {
  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        bgcolor: "#fff",
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        
      }}
    >
      {/* Image wrapper */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          paddingTop: "100%", // 1:1 ratio
          overflow: "hidden",
          bgcolor: "#f5f5f5",
        }}
      >
        <Box
          component="img"
          src={imgSrc}
          alt={name}
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.35s ease",
          }}
        />

   
      </Box>

      {/* Info */}
      <Box sx={{ display: "flex", flexDirection: "column", textAlign: "left", p: 2, pl: 1}}>
        <Typography
          sx={{
            fontSize: "1rem",
            fontWeight: 600,
            color: "black",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {name}
        </Typography>

        <Typography
          sx={{
            fontSize: "0.95rem",
            fontWeight: 300,
            letterSpacing: "-0.3px",
            color: "black"
          }}
        >
          {price.toLocaleString("vi-VN")}₫
        </Typography>
      </Box>
    </Box>
  )
}