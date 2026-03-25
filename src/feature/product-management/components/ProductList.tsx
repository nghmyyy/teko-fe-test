import { useState, useMemo } from "react";
import {
  Box,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  InputAdornment,
  Stack,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { ProductItem } from "./ProductItem";

type CustomAttributes = {
  productlist: {
    items: { name: string; price: number; imageSrc: string }[];
  };
};

type ProductListProps = {
  customAttributes?: CustomAttributes;
};

type SortOption = "newest" | "name_asc" | "name_desc" | "price_asc" | "price_desc";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Mới nhất" },
  { value: "name_asc", label: "Tên: A → Z" },
  { value: "name_desc", label: "Tên: Z → A" },
  { value: "price_asc", label: "Giá: Thấp → Cao" },
  { value: "price_desc", label: "Giá: Cao → Thấp" },
];

export const ProductList = ({ customAttributes }: ProductListProps) => {
  const items = customAttributes?.productlist?.items;

  const [inputValue, setInputValue] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("newest");

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      setSearch(inputValue.trim());
    }
  };

  const filteredItems = useMemo(() => {
    // Filter out các item undefined hoặc thiếu name/price hợp lệ
    let result = (items ?? []).filter(
      (i) => i != null && typeof i.name === "string" && typeof i.price === "number"
    );

    if (search) {
      result = result.filter((i) =>
        i.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    result.sort((a, b) => {
      switch (sort) {
        case "newest": return 0; // giữ nguyên thứ tự từ mergedItems (localItems trước)
        case "name_asc": return a.name.localeCompare(b.name);
        case "name_desc": return b.name.localeCompare(a.name);
        case "price_asc": return a.price - b.price;
        case "price_desc": return b.price - a.price;
        default: return 0;
      }
    });

    return result;
  }, [items, search, sort]);

  return (
    <Box sx={{ p: "16px" }}>
      <Stack direction="row" spacing={1.5} sx={{ mb: 2 }}>
        <TextField
          size="small"
          placeholder="Tìm kiếm..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          fullWidth
          sx={{
            "& .MuiInputBase-root": {
              height: 36,
              fontSize: 13,
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ fontSize: 18 }} />
              </InputAdornment>
            ),
          }}
        />

        <FormControl
          size="small"
          sx={{
            minWidth: 140,
            "& .MuiInputBase-root": {
              height: 36,
              fontSize: 13,
            },
          }}
        >
          <InputLabel>Sắp xếp</InputLabel>
          <Select
            value={sort}
            label="Sắp xếp"
            onChange={(e) => setSort(e.target.value as SortOption)}
          >
            {SORT_OPTIONS.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>
                {opt.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "12px",
        }}
      >
        {filteredItems.length > 0 ? (
          filteredItems.map((i, index) => (
            <ProductItem
              key={index}
              name={i.name}
              price={i.price}
              imgSrc={i.imageSrc}
            />
          ))
        ) : (
          <Box
            sx={{
              gridColumn: "1 / -1",
              textAlign: "center",
              py: 4,
              color: "text.secondary",
            }}
          >
            Không tìm thấy sản phẩm nào.
          </Box>
        )}
      </Box>
    </Box>
  );
};