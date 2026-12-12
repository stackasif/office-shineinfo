"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";
import { ROLES } from "@/constants";

export default function LoginPage() {
  const router = useRouter();
  const { login, resetPassword, isFirebaseConfigured } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isResetMode, setIsResetMode] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccessMessage("");

    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!isResetMode && password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setIsSubmitting(true);

    try {
      if (isResetMode) {
        await resetPassword(trimmedEmail);
        setSuccessMessage(
          "Password reset link sent! Please check your email inbox."
        );
        setIsSubmitting(false);
        return;
      }

      const { user } = await login(trimmedEmail, password);

      if (user?.role === ROLES.ADMIN) {
        router.push("/admin");
      } else if (user?.role === ROLES.CREATOR) {
        router.push("/creator");
      } else {
        router.push("/dashboard");
      }
    } catch (err) {
      setError(err.message || "Unable to sign in. Please check your credentials.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#E6E3D6] text-[#22201E]">
      {/* Header matching /find-your-creator */}
      <header className="h-[78px] border-b border-[#D5D1C5]">
        <div className="mx-auto flex h-full max-w-[1536px] items-center px-6 sm:px-12">
          <Link
            href="/"
            className="text-[22px] font-bold tracking-tight text-[#22201E]"
          >
            KREVO
          </Link>
        </div>
      </header>

      <section className="flex min-h-[calc(100vh-78px)] items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-xl border border-[#DAD8D0] bg-[#F7F6F0] p-6 shadow-sm sm:p-[30px]">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-sm text-[#77746C] transition hover:text-[#22201E]"
          >
            <span>←</span>
            <span>Back to Home</span>
          </Link>

          <h1 className="text-2xl font-semibold tracking-tight text-[#22201E]">
            {isResetMode ? "Reset Password" : "Welcome Back"}
          </h1>
          <p className="mt-1 text-xs text-[#77746C]">
            {isResetMode
              ? "Enter your account email to receive a password reset link."
              : "Sign in to access your Brand, Creator, or Admin dashboard."}
          </p>

          {!isFirebaseConfigured && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#A87524]/40 bg-[#A87524]/10 p-3 text-xs text-[#7A5314]">
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
              <div>
                <p className="font-medium">Firebase Auth not configured yet</p>
                <p className="mt-0.5 text-[11px]">
                  Add <code className="font-mono">NEXT_PUBLIC_FIREBASE_*</code> keys in{" "}
                  <code className="font-mono">.env.local</code> to enable live login.
                </p>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#B34D45]/30 bg-[#B34D45]/10 p-3 text-xs text-[#B34D45]">
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {successMessage && (
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#39734D]/30 bg-[#39734D]/10 p-3 text-xs text-[#39734D]">
              <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Allow browser's saved email/password autofill prompt when user clicks */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#22201E]">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#77746C]"
                />
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-[#D5D1C5] bg-transparent py-3 pl-10 pr-4 text-sm text-[#22201E] outline-none placeholder:text-[#99958B] focus:border-[#22201E]"
                />
              </div>
            </div>

            {!isResetMode && (
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-medium text-[#22201E]">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setIsResetMode(true);
                      setError("");
                      setSuccessMessage("");
                    }}
                    className="text-[11px] font-medium text-[#77746C] hover:text-[#22201E]"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#77746C]"
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    autoComplete="current-password"
                    minLength={8}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter at least 8 characters"
                    className="w-full rounded-lg border border-[#D5D1C5] bg-transparent py-3 pl-10 pr-10 text-sm text-[#22201E] outline-none placeholder:text-[#99958B] focus:border-[#22201E]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#77746C] hover:text-[#22201E]"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#22201E] px-4 py-2.5 text-sm font-medium text-[#F7F6F0] transition hover:bg-[#3A3834] disabled:opacity-60"
            >
              {isSubmitting
                ? "Please wait..."
                : isResetMode
                  ? "Send Reset Link"
                  : "Sign In"}
              <ArrowRight size={16} />
            </button>
          </form>

          <div className="mt-6 border-t border-[#DAD8D0] pt-4 text-center text-xs text-[#77746C]">
            {isResetMode ? (
              <button
                type="button"
                onClick={() => setIsResetMode(false)}
                className="font-medium text-[#22201E] hover:underline"
              >
                Back to Sign In
              </button>
            ) : (
              <p>
                Don&apos;t have an account?{" "}
                <Link href="/register" className="font-semibold text-[#22201E] hover:underline">
                  Create an account
                </Link>
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
