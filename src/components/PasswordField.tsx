import { TextField, InputAdornment, IconButton } from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import {useState} from "react"

type Strength = { score: number; label: string; color: string };

type Props = {
  value: string;
  error?: string;
  onChange: (v: string) => void;
  strength: Strength;
  showPasswordState?: [boolean, (v: boolean) => void]; // optional
};

const PasswordField: React.FC<Props> = ({ value, error, onChange, strength, showPasswordState }) => {
  const [show, setShow] = useState(false);


  return (
    <>
      <TextField
        fullWidth
        type={show ? "text" : "password"}
        name="password"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        label="Password"
        error={!!error}
        helperText={error || " "}
        variant="outlined"
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={() => setShow(!show)} edge="end">
                {show ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        }}
      />
      {value && (
        <div className="mt-1">
          <div className="flex items-center gap-2">
            <progress max={6} value={strength.score} className="w-full" />
            <small>{strength.label}</small>
          </div>
        </div>
      )}
    </>
  );
};

export default PasswordField;
