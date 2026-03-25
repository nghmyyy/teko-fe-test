import type { FormFieldConfig } from "./ProductSubmitForm";
import { FormControl, FormHelperText, Typography, Box } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CloseIcon from "@mui/icons-material/Close";
import { useMemo } from "react";

type FileUploadFieldProps = {
  cfg: FormFieldConfig;
  value: File | null;
  onChange: (file: File | null) => void;
  error?: string;
};

export const FileUploadField: React.FC<FileUploadFieldProps> = ({ cfg, value, onChange, error }) => {
  const previewUrl = useMemo(() => {
    if (!value) {
      return null;
    }
    return URL.createObjectURL(value);
  }, [value]);

  return (
    <FormControl error={!!error} fullWidth>
      {/* Label */}
      <Box sx={{
        display: "flex", justifyContent: "flex-start"
      }} >
      <Typography
        component="label"
        htmlFor={cfg.name}
        sx={{
            display: "block",
            fontSize: "1rem",
            fontWeight: 500,
            mb: 0.75,
            ml: 1,
            letterSpacing: "0.02em",
        }}
      >
        Ảnh sản phẩm
      </Typography>
</Box>
      {value && previewUrl ? (
        <Box
  sx={{
    position: "relative",
    width: "fit-content",
    borderRadius: "10px",
    overflow: "hidden",
    border: "1px solid #e8e8e8",
    bgcolor: "#fafafa",
    mx: "auto"
  }}
>
  <Box
    component="img"
    src={previewUrl}
    alt="preview"
    sx={{
      display: "block",
      maxWidth: "300px",  
      width: "auto",      
      height: "auto",
    }}
  />

  <Box
    onClick={() => onChange(null)}
    sx={{
      position: "absolute",
      top: 8,
      right: 8,
      width: 28,
      height: 28,
      borderRadius: "50%",
      bgcolor: "rgba(0,0,0,0.55)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transition: "background 0.2s",
      "&:hover": { bgcolor: "rgba(0,0,0,0.8)" },
    }}
  >
    <CloseIcon sx={{ fontSize: 16, color: "#fff" }} />
  </Box>
</Box>
      ) : (
        <Box
          component="label"
          htmlFor={cfg.name}
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            width: "fit-content",
            height: "auto",
            gap: 1,
            p: 3,
            border: "1.5px dashed",
            borderColor: error ? "error.main" : "#e0e0e0",
            borderRadius: "10px",
            cursor: "pointer",
            bgcolor: "#fafafa",
          }}
        >
          <input
            id={cfg.name}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              const file = e.target.files?.[0] ?? null;
              onChange(file);
              e.target.value = "";
            }}
          />
          <CloudUploadIcon sx={{ color: error ? "error.main" : "#bbb", fontSize: 28 }} />
          <Typography sx={{ fontSize: "0.8rem"}}>
            Chọn tệp tin (tối đa 5MB)
          </Typography>
        </Box>
      )}

      {error && (
        <FormHelperText sx={{ fontSize: "0.72rem", mt: 0.5, mx: 0 }}>
          {error}
        </FormHelperText>
      )}
    </FormControl>
  );
};