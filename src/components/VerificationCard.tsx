// components/signup/VerificationCard.tsx
import { Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";
import useEmailVerificationPoll from "..//hooks/useEmailVerificationPoll";

type Props = {
  email: string;
  onExitToLogin: () => void;
};

const VerificationCard: React.FC<Props> = ({ email, onExitToLogin }) => {
  const { isLoading, resend } = useEmailVerificationPoll({ email });

  return (
    <>
      <Box textAlign="center" mb={6}>
        <Typography variant="h5" fontWeight="bold">Verify Your Email</Typography>
        <Typography variant="body2" mt={2}>
          We’ve sent a verification link to <strong>{email}</strong>
        </Typography>
        <Typography variant="body2" color="text.disabled" mt={4}>
          Please check your email and click the verification link to complete your registration.
        </Typography>
      </Box>

      <div className="text-center">
        <p className="text-sm text-gray-600">
          Didn’t receive the email?{" "}
          <button onClick={resend} className="text-emerald-600 font-medium" disabled={isLoading}>
            Resend Email
          </button>
        </p>
        <div className="mt-4">
          <Link to="/login" className="text-sm font-medium text-emerald-600" onClick={onExitToLogin}>
            Return to Login
          </Link>
        </div>
      </div>
    </>
  );
};

export default VerificationCard;
