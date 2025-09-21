import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { auth } from "../firebase";
import { sendVerificationEmail } from "../authUtils";

type Args = { email: string };

export default function useEmailVerificationPoll({ email }: Args) {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    if (!auth.currentUser) return;

    const interval = setInterval(async () => {
      if (cancelled) return;
      await auth.currentUser?.reload();
      if (auth.currentUser?.emailVerified) {
        clearInterval(interval);
        if (cancelled) return;
        toast.success("Email verified successfully! Redirecting...");
        const isNewUser = sessionStorage.getItem("isNewUser") === "true";
        sessionStorage.removeItem("isNewUser");
        navigate(isNewUser ? "/feedback" : "/dashboard");
      }
    }, 3000);

    return () => { cancelled = true; clearInterval(interval); };
  }, [navigate]);

  const resend = async () => {
    if (!auth.currentUser) return;
    setIsLoading(true);
    try {
      const res = await sendVerificationEmail(auth.currentUser);
      if (!res?.success) throw new Error(res?.message || "Failed to resend verification email");
      toast.success("Verification email resent! Check your inbox/spam.");
    } catch (e) {
      toast.error("Failed to resend verification email. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return { isLoading, resend };
}
