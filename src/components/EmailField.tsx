import React from "react";
import { TextField } from "@mui/material";

type Props = {
  value: string;
  error?: string;
  onChange: (v: string) => void;
};

const EmailField: React.FC<Props> = ({ value, error, onChange }) => {
  return (
    <TextField
      fullWidth
      type="email"
      name="email"
      label="Email"
      placeholder="Email"
      autoComplete="email"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      error={!!error}
      helperText={error || " "}
      variant="outlined"
    />
  );
};

export default EmailField;
