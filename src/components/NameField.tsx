import React from "react";
import { TextField } from "@mui/material";

type Props = {
  value: string;
  error?: string;
  onChange: (v: string) => void;
};

const NameField: React.FC<Props> = ({ value, error, onChange }) => {
  return (
    <TextField
      fullWidth
      name="name"
      label="Name"
      placeholder="Name"
      autoComplete="name"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      error={!!error}
      helperText={error || " "}
      variant="outlined"
    />
  );
};

export default NameField;
