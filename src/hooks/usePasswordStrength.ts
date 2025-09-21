import { useState } from "react";

export type PasswordStrength = { score: number; label: string; color: string };

export default function usePasswordStrength() {
  const [strength, setStrength] = useState<PasswordStrength>({ score: 0, label: "", color: "" });

  const calc = (password: string): PasswordStrength => {
    let score = 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    const label = score <= 2 ? "Weak" : score <= 4 ? "Medium" : "Strong";
    const color = score <= 2 ? "text-red-500" : score <= 4 ? "text-yellow-500" : "text-green-500";
    return { score, label, color };
  };

  const setPassword = (pwd: string) => setStrength(pwd ? calc(pwd) : { score: 0, label: "", color: "" });

  return { strength, setPassword };
}
