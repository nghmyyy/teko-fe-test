import { useForm, Controller, type FieldValues } from "react-hook-form";
import { Box, TextField, Typography, InputAdornment } from "@mui/material";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ButtonComponent } from "../../../components/ButtonComponent";
import { FileUploadField } from "./FileUploadField";

// ─── Types ───────────────────────────────────────────────────────────────────

type FieldType = "text" | "number" | "file_upload";

export type FormFieldConfig = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  maxLength?: number;
  minValue?: number;
  maxValue?: number;
};

export type ProductFormData = {
  [key: string]: string | number | File | null | undefined;
};

type ProductSubmitFormProps = {
  form: FormFieldConfig[];
  button: { text?: string };
  onSubmit?: (data: ProductFormData) => void | Promise<void>;
};

// ─── Validate rules ──────────────────────────────────────────────────────────

function buildRules(cfg: FormFieldConfig) {
  return {
    required: cfg.required ? `${cfg.label} là bắt buộc` : false,
    validate: (value: unknown) => {
      // Validate file_upload required (value là null khi chưa chọn)
      if (cfg.type === "file_upload") {
        if (cfg.required && !value) return `${cfg.label} là bắt buộc`;
        return true;
      }

      if (cfg.type === "text" && typeof value === "string") {
        if (cfg.maxLength && value.length > cfg.maxLength)
          return `Tối đa ${cfg.maxLength} ký tự`;
      }
      if (cfg.type === "number" && value !== "" && value !== undefined) {
        const n = Number(value);
        if (isNaN(n)) return "Giá trị không hợp lệ";
        if (cfg.minValue !== undefined && n < cfg.minValue)
          return `Tối thiểu ${cfg.minValue.toLocaleString("vi-VN")} ₫`;
        if (cfg.maxValue !== undefined && n > cfg.maxValue)
          return `Tối đa ${cfg.maxValue.toLocaleString("vi-VN")} ₫`;
      }
      return true;
    },
  };
}

// ─── ProductSubmitForm ───────────────────────────────────────────────────────

export const ProductSubmitForm = ({ form, button, onSubmit }: ProductSubmitFormProps) => {
  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<FieldValues>({
    defaultValues: form.reduce<FieldValues>((acc, cfg) => {
      acc[cfg.name] = cfg.type === "file_upload" ? null : "";
      return acc;
    }, {}),
  });

  const onValid = async (data: FieldValues) => {
    await onSubmit?.(data as ProductFormData);
    reset();
    toast.success("Thêm sản phẩm thành công!");
  };

  const onInvalid = () => {
    toast.error("Vui lòng kiểm tra lại các trường chưa hợp lệ.");
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onValid, onInvalid)}
      noValidate
      sx={{ display: "flex", flexDirection: "column", gap: 2.5, p: 2 }}
    >
      {form.map((cfg) => (
        <Controller
          key={cfg.name}
          name={cfg.name}
          control={control}
          rules={buildRules(cfg)}
          render={({ field }) => {
            const errorMsg = errors[cfg.name]?.message as string | undefined;
            const watchedValue = watch(cfg.name);
            const charCount = (watchedValue as string)?.length ?? 0;

            if (cfg.type === "file_upload") {
              return (
                <FileUploadField
                  cfg={cfg}
                  value={field.value as File | null}
                  onChange={field.onChange}
                  error={errorMsg}
                />
              );
            }

            return (
              <Box>
                {/* Floating label above */}
                <Box sx={{ display: "flex", justifyContent: "flex-start" }}>
                  {cfg.required && (
                    <Typography component="span" sx={{ color: "#e53935", ml: 0.3 }}>
                      *
                    </Typography>
                  )}
                  <Typography
                    component="label"
                    htmlFor={cfg.name}
                    sx={{
                      display: "block",
                      fontSize: "1rem",
                      fontWeight: 500,
                      color: errorMsg ? "#d32f2f" : "#000",
                      mb: 0.75,
                      ml: 0.25,
                      letterSpacing: "0.02em",
                    }}
                  >
                    {cfg.label}
                  </Typography>
                </Box>

                <TextField
                  id={cfg.name}
                  required={cfg.required}
                  type={cfg.type === "number" ? "number" : "text"}
                  value={field.value as string}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={!!errorMsg}
                  helperText={
                    errorMsg ??
                    (cfg.maxLength && charCount > 0
                      ? `${charCount}/${cfg.maxLength} ký tự`
                      : undefined)
                  }
                  inputProps={{
                    maxLength: cfg.maxLength,
                    min: cfg.minValue,
                    max: cfg.maxValue,
                  }}
                  InputProps={
                    cfg.type === "number"
                      ? {
                          endAdornment: (
                            <InputAdornment position="end">
                              <Typography sx={{ fontSize: "0.8rem", color: "#aaa" }}>
                                ₫
                              </Typography>
                            </InputAdornment>
                          ),
                        }
                      : undefined
                  }
                  fullWidth
                  variant="outlined"
                  size="small"
                />
              </Box>
            );
          }}
        />
      ))}

      {/* Submit */}
      <Box sx={{ pt: 1 }}>
        <ButtonComponent
          customAttribute={{ button: { text: button?.text ?? "Xác nhận" } }}
          onClick={handleSubmit(onValid, onInvalid)}
          variant="contained"
          size="large"
        />
      </Box>
    </Box>
  );
};