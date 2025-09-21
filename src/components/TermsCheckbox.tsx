import React from "react";
import {
  Checkbox,
  FormControlLabel,
  Typography,
  Link as MUILink,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

type Props = {
  checked: boolean;
  error?: string;
  onChange: (v: boolean) => void;
  termsPath?: string; // default: "/terms"
};

const TermsCheckbox: React.FC<Props> = ({ checked, error, onChange, termsPath = "/terms" }) => {
  return (
    <>
      <FormControlLabel
        control={
          <Checkbox
            name="agreeToTerms"
            checked={checked}
            onChange={(_, v) => onChange(v)}
          />
        }
        label={
          <Typography variant="body2" color="text.primary">
            I Agree{" "}
            <MUILink component={RouterLink} to={termsPath} underline="hover">
              Terms and Conditions
            </MUILink>
          </Typography>
        }
      />
      {error && (
        <Typography variant="caption" color="error" sx={{ ml: 4 }}>
          {error}
        </Typography>
      )}
    </>
  );
};

export default TermsCheckbox;
