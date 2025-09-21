export default function mapFirebaseSignupError(err: unknown): string {
    const code = (err as { code?: string })?.code;
    switch (code) {
      case "auth/email-already-in-use": return "This email is already registered. Please try logging in.";
      case "auth/invalid-email": return "Please enter a valid email address.";
      case "auth/operation-not-allowed": return "Email/password registration is not enabled. Please contact support.";
      case "auth/weak-password": return "Please choose a stronger password.";
      default: return (err as { message?: string })?.message || "Failed to sign up. Please try again.";
    }
  }
  