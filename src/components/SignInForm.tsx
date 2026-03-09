"use client"

import { createClient } from "@/lib/supabase/client";
import { SignInFormInputs, signInFormSchema } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";



const SignInForm = () => {
    const supabase = createClient();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<SignInFormInputs>({
        resolver: zodResolver(signInFormSchema),
    });

    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [authError, setAuthError] = useState<string | null>(null);

    const handleSignIn: SubmitHandler<SignInFormInputs> = async (data) => {
        setLoading(true);
        setAuthError(null);

        try {
            const { error } = await supabase.auth.signInWithPassword({
                email: data.email,
                password: data.password,
            });

            if (error) throw error;

            router.push("/");
        } catch (error: any) {
            setAuthError(error.message || "Invalid login credentials.");
            console.error("SignIn error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            className="flex flex-col gap-4"
            onSubmit={handleSubmit(handleSignIn)}
        >
            {/* Email */}
            <div className="flex flex-col gap-1">
                <label htmlFor="email" className="text-xs text-gray-500 font-medium">
                    Email
                </label>
                <input
                    className="border-b border-gray-200 py-2 outline-none text-sm"
                    type="email"
                    id="email"
                    placeholder="johndoe@gmail.com"
                    {...register("email")}
                />
                {errors.email && (
                    <p className="text-xs text-red-500">{errors.email.message}</p>
                )}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1">
                <label htmlFor="password" className="text-xs text-gray-500 font-medium">
                    Password
                </label>
                <input
                    className="border-b border-gray-200 py-2 outline-none text-sm"
                    type="password"
                    id="password"
                    placeholder="••••••••"
                    {...register("password")}
                />
                {errors.password && (
                    <p className="text-xs text-red-500">{errors.password.message}</p>
                )}
            </div>

            {/* Auth error */}
            {authError && (
                <p className="text-xs text-red-500 bg-red-50 p-2 rounded">
                    {authError}
                </p>
            )}

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-gray-800 hover:bg-gray-900 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 text-white p-2 rounded-lg cursor-pointer flex items-center justify-center gap-2"
            >
                {loading ? (
                    <>
                        <Loader2 className="w-3 h-3 animate-spin" />
                        Signing in…
                    </>
                ) : (
                    <>
                        Sign In
                        <ArrowRight className="w-3 h-3" />
                    </>
                )}
            </button>

            {/* Link to Sign Up */}
            <p className="text-xs text-center text-gray-500 mt-2">
                Don’t have an account?{" "}
                <Link
                    href="/signup"
                    className="text-gray-800 font-medium hover:underline"
                >
                    Sign Up
                </Link>
            </p>
        </form>
    );
};

export default SignInForm;
