"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Eye, EyeOff, X } from 'lucide-react';

// Form validation schema
export const formSchema = z.object({
  email: z.string().min(1, "Email is required").email("Please enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character"),
});

// Icons
const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24">
    <path fill="#ffffff" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#ffffff" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#ffffff" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path fill="#ffffff" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

const GitHubIcon = () => (
  <svg className="w-5 h-5" fill="#ffffff" viewBox="0 0 24 24">
    <path d="M12 0C5.374 0 0 5.373 0 12 0 17.302 3.438 21.8 8.207 23.387c.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

// Input wrapper component
const MotionInputWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="rounded-[12px] border border-[#5D5959] bg-[#343434] backdrop-blur-sm transition-all duration-200 focus-within:border-[#00ffff] focus-within:shadow-lg focus-within:shadow-[#00ffff]/20">
    {children}
  </div>
);

interface SignInPageProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  onBack?: () => void;
}

export default function SigninClient({
  title = <span className="font-['Poppins:SemiBold',_sans-serif] text-[#ffffff]">Welcome back</span>,
  description = "Sign in to your Motion account",
  onBack,
}: SignInPageProps = {}) {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/chat";

  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });


  const handleCredentialSignIn = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);

    try {
      const result = await signIn("credentials", {
        email: values.email,
        password: values.password,
        callbackUrl,
        redirect: false,
      });

      if (result?.error) {
        form.setError("email", {
          message: "Invalid credentials. Please try again.",
        });
      } else if (result?.ok) {
        window.location.href = callbackUrl;
      }
    } catch (err: unknown) {
      form.setError("email", {
        message: err instanceof Error ? err.message : "An error occurred. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleProviderSignIn = async (provider: string) => {
    setIsLoading(true);
    try {
      await signIn(provider, { callbackUrl });
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen flex bg-[#040404] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#131313]" />

      {/* Close Button */}
      {onBack && (
        <div className="absolute top-4 right-4 z-30 animate-fade-in-down">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-[rgba(55,55,55,0.4)] backdrop-blur-[42.3px] backdrop-filter border border-[rgba(255,255,255,0.1)] rounded-full flex items-center justify-center text-[#ffffff] hover:bg-[rgba(55,55,55,0.6)] hover:border-[#00ffff] hover:text-[#00ffff] transition-all duration-200 hover:scale-110 hover:shadow-lg hover:shadow-[#00ffff]/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Left column: sign-in form */}
      <section className="relative z-10 flex-1 flex items-center justify-center p-6 lg:p-8">
        <div className="w-full max-w-md">
          <div className="flex flex-col gap-4">
            <div className="animate-fade-in-up animation-delay-200 mb-2">
              <h1 className="text-2xl md:text-3xl font-['Poppins:SemiBold',_sans-serif] text-[#ffffff] leading-tight mb-1">{title}</h1>
              <p className="font-['Poppins:Regular',_sans-serif] text-sm text-[#ffffff] opacity-70">{description}</p>
            </div>

            <form className="space-y-4" onSubmit={form.handleSubmit(handleCredentialSignIn)}>
              <div className="animate-fade-in-up animation-delay-400">
                <label className="block font-['Poppins:Medium',_sans-serif] text-xs text-[#ffffff] mb-1.5">Email Address</label>
                <MotionInputWrapper>
                  <input
                    {...form.register("email")}
                    type="email"
                    placeholder="Enter your email address"
                    className="w-full bg-transparent font-['Poppins:Regular',_sans-serif] text-sm text-[#ffffff] placeholder:text-[#ffffff] placeholder:opacity-50 p-3 rounded-[12px] focus:outline-none"
                  />
                </MotionInputWrapper>
                {form.formState.errors.email && (
                  <p className="mt-1 font-['Poppins:Regular',_sans-serif] text-xs text-red-400">{form.formState.errors.email.message}</p>
                )}
              </div>

              <div className="animate-fade-in-up animation-delay-600">
                <label className="block font-['Poppins:Medium',_sans-serif] text-xs text-[#ffffff] mb-1.5">Password</label>
                <MotionInputWrapper>
                  <div className="relative">
                    <input
                      {...form.register("password")}
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      className="w-full bg-transparent font-['Poppins:Regular',_sans-serif] text-sm text-[#ffffff] placeholder:text-[#ffffff] placeholder:opacity-50 p-3 pr-10 rounded-[12px] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-2.5 flex items-center"
                    >
                      {showPassword ?
                        <EyeOff className="w-4 h-4 text-[#ffffff] opacity-50 hover:opacity-80 transition-opacity duration-200" /> :
                        <Eye className="w-4 h-4 text-[#ffffff] opacity-50 hover:opacity-80 transition-opacity duration-200" />
                      }
                    </button>
                  </div>
                </MotionInputWrapper>
                {form.formState.errors.password && (
                  <p className="mt-1 font-['Poppins:Regular',_sans-serif] text-xs text-red-400">{form.formState.errors.password.message}</p>
                )}
              </div>

              <div className="animate-fade-in-up animation-delay-800 flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-3.5 h-3.5 rounded border-[#5D5959] bg-[#343434] text-[#00ffff] focus:ring-[#00ffff] focus:ring-2"
                  />
                  <span className="font-['Poppins:Regular',_sans-serif] text-[#ffffff] opacity-80">Keep me signed in</span>
                </label>
                <Link
                  href="/auth/reset-password"
                  className="font-['Poppins:Regular',_sans-serif] text-[#00ffff] hover:opacity-80 transition-opacity duration-200"
                >
                  Reset password
                </Link>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="animate-fade-in-up animation-delay-1000 w-full rounded-[65px] bg-[#00ffff] hover:bg-[#00bfff] py-3 font-['Poppins:SemiBold',_sans-serif] text-sm text-[#000000] hover:shadow-lg hover:shadow-[#00ffff]/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            {/* Switch to Signup */}
            <div className="text-center animate-fade-in-up animation-delay-1100">
              <span className="font-['Poppins:Regular',_sans-serif] text-xs text-[#ffffff] opacity-70">
                New to our platform?{' '}
              </span>
              <Link
                href="/auth/signup"
                className="font-['Poppins:Medium',_sans-serif] text-xs text-[#00ffff] hover:opacity-80 transition-opacity duration-200"
              >
                Create Account
              </Link>
            </div>

            <div className="animate-fade-in-up animation-delay-1200 relative flex items-center justify-center my-2">
              <div className="flex-1 border-t border-[#5D5959]"></div>
              <span className="px-3 font-['Poppins:Regular',_sans-serif] text-xs text-[#ffffff] opacity-50">
                or continue with
              </span>
              <div className="flex-1 border-t border-[#5D5959]"></div>
            </div>

            <div className="space-y-2.5 animate-fade-in-up animation-delay-1400">
              <button
                type="button"
                onClick={() => handleProviderSignIn("google")}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2.5 bg-[#343434] hover:bg-[#4a4a4a] border border-[#5D5959] hover:border-[#00ffff] rounded-[12px] py-3 font-['Poppins:Medium',_sans-serif] text-sm text-[#ffffff] transition-all duration-200 hover:shadow-lg hover:shadow-[#00ffff]/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <GoogleIcon />
                Continue with Google
              </button>

              <button
                type="button"
                onClick={() => handleProviderSignIn("github")}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2.5 bg-[#343434] hover:bg-[#4a4a4a] border border-[#5D5959] hover:border-[#00ffff] rounded-[12px] py-3 font-['Poppins:Medium',_sans-serif] text-sm text-[#ffffff] transition-all duration-200 hover:shadow-lg hover:shadow-[#00ffff]/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <GitHubIcon />
                Continue with GitHub
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}