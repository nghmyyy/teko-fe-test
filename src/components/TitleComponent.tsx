import { Box, Typography } from "@mui/material";

interface CustomAttributes {
  label?: {
    text?: string;
  };
}

interface TitleComponentProps {
  customAttributes?: CustomAttributes;
}

export const TitleComponent = ({ customAttributes }: TitleComponentProps) => {
  const title = customAttributes?.label?.text || "";

  return (
    <Box mb={2}>
      <Typography variant="h5" fontWeight="bold" color="black">
        {title}
      </Typography>
    </Box>
  );
};