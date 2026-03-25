import { Button } from "@mui/material";
import type { ButtonProps as MuiButtonProps } from "@mui/material";

type ButtonProps = {
  customAttribute?: {
    button: {
      text: string
    }
  }
  onClick?: () => void;
  color?: MuiButtonProps["color"];
  size?: MuiButtonProps["size"];
  variant?: MuiButtonProps["variant"];
};

export const ButtonComponent = ({ customAttribute, onClick, color, size, variant }: ButtonProps) => {
  const buttonText = customAttribute?.button?.text || "";

  return (
    <Button variant={variant} color={color} size={size} onClick={onClick} sx={{mx: 5}}>
      {buttonText}
    </Button>
  );
};