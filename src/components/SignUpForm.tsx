"use client";

import { createClient } from "@/lib/supabase/client";
import { SignUpFormInputs, signUpFormSchema } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";

const SignUpForm = () => {
    const supabase = createClient();
    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<SignUpFormInputs>({
        resolver: zodResolver(signUpFormSchema),
    });

    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [authError, setAuthError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    const handleSignUpForm: SubmitHandler<SignUpFormInputs> = async (data) => {
        setLoading(true);
        setAuthError(null);
        setSuccessMessage(null);

        try {
            // 1️⃣ Validation already handled by Zod resolver

            // 2️⃣ Upload image to Supabase Storage
            const fileExt = data.image.name.split(".").pop();
            const fileName = `${crypto.randomUUID()}.${fileExt}`;
            const filePath = `${fileName}`; // Upload to the root of the 'avatars' bucket

            const { error: uploadError } = await supabase.storage
                .from("avatars")
                .upload(filePath, data.image, {
                    cacheControl: '3600',
                    upsert: false
                });

            if (uploadError) {
                console.error("Upload error:", uploadError);
                throw new Error(`Failed to upload image: ${uploadError.message}`);
            }

            // 3️⃣ Get public URL
            const { data: publicUrlData } = supabase.storage
                .from("avatars")
                .getPublicUrl(filePath);

            const imageUrl = publicUrlData.publicUrl;

            // 4️⃣ Create user with image URL in metadata
            const { error: signUpError } = await supabase.auth.signUp({
                email: data.email,
                password: data.password,
                options: {
                    data: {
                        name: data.name,
                        avatar_url: imageUrl,
                    },
                },
            });

            if (signUpError) throw signUpError;

            setSuccessMessage(
                "Account created! Please check your email to confirm your account."
            );

            // 5️⃣ Redirect on success
            setTimeout(() => {
                router.push("/");
            }, 2500);

        } catch (error: any) {
            setAuthError(error.message || "An unexpected error occurred during signup.");
            console.error("Signup error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            className="flex flex-col gap-4"
            onSubmit={handleSubmit(handleSignUpForm)}
        >
            {/* Name */}
            <div className="flex flex-col gap-1">
                <label htmlFor="name" className="text-xs text-gray-500 font-medium">
                    Name
                </label>
                <input
                    className="border-b border-gray-200 py-2 outline-none text-sm"
                    type="text"
                    id="name"
                    placeholder="John Doe"
                    {...register("name")}
                />
                {errors.name && (
                    <p className="text-xs text-red-500">{errors.name.message}</p>
                )}
            </div>

            {/* Image */}
            <div className="flex flex-col gap-1">
                <label htmlFor="image" className="text-xs text-gray-500 font-medium">
                    Image
                </label>
                <input
                    type="file"
                    accept="image/*"
                    className="border-b border-gray-200 py-2 outline-none text-sm"
                    onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                            setValue("image", e?.target?.files[0]);
                        }
                    }}
                />
                {errors.image && (
                    <p className="text-xs text-red-500">{errors.image.message}</p>
                )}
            </div>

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

            {/* Supabase error */}
            {authError && (
                <p className="text-xs text-red-500 bg-red-50 p-2 rounded">{authError}</p>
            )}

            {/* Success message */}
            {successMessage && (
                <p className="text-xs text-green-600 bg-green-50 p-2 rounded">
                    {successMessage}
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
                        Creating account…
                    </>
                ) : (
                    <>
                        Sign Up
                        <ArrowRight className="w-3 h-3" />
                    </>
                )}
            </button>
        </form>
    );
};

export default SignUpForm;

