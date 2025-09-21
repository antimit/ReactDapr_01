import { TextField, InputAdornment, IconButton } from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import CheckCircle from "@mui/icons-material/CheckCircle";
import Cancel from "@mui/icons-material/Cancel";
import { useState } from "react";

type Props = {
  value: string;
  error?: string;
  onChange: (v: string) => void;
  passwordsMatch: boolean;
};

const ConfirmPasswordField: React.FC<Props> = ({ value, error, onChange, passwordsMatch }) => {
  const [show, setShow] = useState(false);
  return (
    <TextField
      fullWidth
      type={show ? "text" : "password"}
      name="confirmPassword"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      label="Confirm Password"
      error={!!error || (value.length > 0 && !passwordsMatch)}
      helperText={error || " "}
      variant="outlined"
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            {value && (passwordsMatch ? <CheckCircle color="success" fontSize="small" /> : <Cancel color="error" fontSize="small" />)}
            <IconButton onClick={() => setShow(!show)} edge="end" sx={{ ml: 1 }}>
              {show ? <VisibilityOff /> : <Visibility />}
            </IconButton>
          </InputAdornment>
        ),
      }}
    />
  );
};

export default ConfirmPasswordField;
