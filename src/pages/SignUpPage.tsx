// components/signup/SignupPage.tsx
import { useState } from "react";
import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";
import VerificationCard from "../components/VerificationCard";
import SignupForm from "../components/SignupForm";

const SignupPage: React.FC = () => {
  const [showVerification, setShowVerification] = useState(false);
  const [verificationEmail, setVerificationEmail] = useState("");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <div className="mb-6 text-center">
        <h1 className="text-4xl font-bold">ProjectTask</h1>
      </div>

      <motion.div
        className="bg-white p-8 rounded-3xl w-full max-w-md shadow-xl border border-emerald-100"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
      >
        {showVerification ? (
          <VerificationCard
            email={verificationEmail}
            onExitToLogin={() => setShowVerification(false)}
          />
        ) : (
          <SignupForm
            onVerificationNeeded={(email) => {
              setVerificationEmail(email);
              setShowVerification(true);
            }}
          />
        )}
      </motion.div>
    </div>
  );
};

export default SignupPage;
