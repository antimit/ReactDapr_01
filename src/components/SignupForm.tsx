import { useState, useEffect } from "react";
import { Stack, Box, Divider, Typography, Button } from "@mui/material";
import { motion } from "framer-motion";

// fields are siblings of SignupForm.tsx
import NameField from "./NameField";
import EmailField from "./EmailField";
import PasswordField from "./PasswordField";
import ConfirmPasswordField from "./ConfirmPasswordField";
import TermsCheckbox from "./TermsCheckbox";

import { SignupSchema, type SignupInput } from "../validation/signup.schema";


import { auth, provider, signInWithPopup, createUserWithEmailAndPassword } from "../firebase";


import { sendVerificationEmail } from "../authUtils";

import { UserAPI } from "../api/UserApi";

import usePasswordStrength from "../hooks/usePasswordStrength";
import mapFirebaseSignupError from "../hooks/mapFirebaseSignupError";

import { toast } from 'react-toastify';




type Props = {
    onVerificationNeeded: (email: string) => void;
};

type FormErrors = Partial<Record<keyof SignupInput | "general", string>>;

const SignupForm: React.FC<Props> = ({ onVerificationNeeded }) => {
    const [formData, setFormData] = useState<SignupInput>({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        agreeToTerms: false,
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [isLoading, setIsLoading] = useState(false);
    const { strength, setPassword } = usePasswordStrength();

    const passwordsMatch =
        !!formData.password &&
        !!formData.confirmPassword &&
        formData.password === formData.confirmPassword;
        //!!"" => false ; !!"something" => true
    useEffect(() => { setPassword(formData.password); }, [formData.password]);

    const onChange = (name: keyof SignupInput, value: string | boolean) => {
        setFormData(prev => ({ ...prev, [name]: value } as SignupInput));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
    };

    const handleGoogleSignUp = async () => {
        try {
            setIsLoading(true);
            const result = await signInWithPopup(auth, provider);
            const user = result.user;

            const saved = await UserAPI.createUser({
                uid: user.uid,
                email: user.email || "",
                displayName: user.displayName || user.email?.split("@")[0] || "",
                name: user.displayName || user.email?.split("@")[0] || "",
                photoURL: user.photoURL || null,
                emailVerified: user.emailVerified,
            });

            sessionStorage.setItem("userData", JSON.stringify(saved));
            onVerificationNeeded(user.email || "");
        } catch (e: unknown) {
            const msg = (e as { message?: string })?.message || "Failed to sign up with Google.";
            setErrors(prev => ({ ...prev, general: msg }));
            toast.error(msg);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
        e.preventDefault();

        const parsed = SignupSchema.safeParse(formData);
        if (!parsed.success) {
            const fieldErrors: FormErrors = {};
            for (const issue of parsed.error.issues) {
                const key = issue.path[0] as keyof SignupInput;
                if (!fieldErrors[key]) fieldErrors[key] = issue.message;
            }
            setErrors(fieldErrors);
            console.log(fieldErrors);
            return;
        }
        const clean = parsed.data;

        setIsLoading(true);
        try {
            const { user } = await createUserWithEmailAndPassword(auth, clean.email, clean.password);


            sessionStorage.setItem("tempUser", JSON.stringify({ email: user.email, uid: user.uid }));

            try {
                const result = await sendVerificationEmail(user);
                if (!result?.success) throw new Error(result?.message || "Failed to send verification email");
            } catch (err) {
                toast.error("Failed to send verification email. You can try again later.");
            }

            try {
                await UserAPI.createUser({
                    uid: user.uid,
                    email: user.email ?? clean.email,
                    displayName: clean.name,
                    name: clean.name,
                    photoURL: null,
                    emailVerified: false,
                });
            } catch {
                toast.warn("Account created, but saving profile failed. You can continue.");
            }

            sessionStorage.setItem("isNewUser", "true");
            onVerificationNeeded(clean.email);
        } catch (err) {
            const msg = mapFirebaseSignupError(err);
            setErrors(prev => ({ ...prev, general: msg }));
            toast.error(msg);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2.5}>
                <NameField value={formData.name} error={errors.name} onChange={v => onChange("name", v)} />
                <EmailField value={formData.email} error={errors.email} onChange={v => onChange("email", v)} />
                <PasswordField
                    value={formData.password}
                    error={errors.password}
                    showPasswordState={[undefined as never,] as any}
                    onChange={v => onChange("password", v)}
                    strength={strength}
                />
                <ConfirmPasswordField
                    value={formData.confirmPassword}
                    error={errors.confirmPassword}
                    onChange={v => onChange("confirmPassword", v)}
                    passwordsMatch={passwordsMatch}
                />
                <TermsCheckbox
                    checked={formData.agreeToTerms}
                    error={errors.agreeToTerms}
                    onChange={v => onChange("agreeToTerms", v)}
                />

                <Button type="submit" fullWidth size="large" variant="contained" disabled={isLoading} sx={{ borderRadius: 999 }}>
                    {isLoading ? "Signing up..." : "Sign Up"}
                </Button>

                <Divider><Typography variant="body2" color="text.secondary">Or</Typography></Divider>

                <Button type="button" fullWidth variant="outlined" onClick={handleGoogleSignUp} sx={{ borderRadius: 999, py: 1.25 }}>
                    Sign Up With Google
                </Button>

                {errors.general && (
                    <Typography variant="body2" color="error" align="center">{errors.general}</Typography>
                )}
            </Stack>
        </Box>
    );
};

export default SignupForm;