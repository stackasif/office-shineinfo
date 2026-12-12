"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  Building2,
  User,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";
import { ROLES } from "@/constants";

const categories = [
  "Fashion & Apparel",
  "Beauty & Skincare",
  "Health & Wellness",
  "Food & Beverages",
  "Fitness & Sports",
  "Electronics & Gadgets",
  "Home & Lifestyle",
  "Travel & Hospitality",
  "Jewellery & Accessories",
  "Education & EdTech",
  "E-commerce & Retail",
  "Other",
];

export default function RegisterPage() {
  const router = useRouter();
  const { register, isFirebaseConfigured } = useAuth();

  const [currentStep, setCurrentStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [selectedRole, setSelectedRole] = useState(ROLES.BRAND);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const roleParam = params.get("role");
    if (roleParam === ROLES.CREATOR) {
      Promise.resolve().then(() => setSelectedRole(ROLES.CREATOR));
    }
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    businessName: "",
    businessCategory: "",
    creatorUsername: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleBack() {
    setError("");
    setDirection(-1);
    setCurrentStep(1);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (currentStep === 1) {
      if (formData.password.length < 8) {
        setError("Password must be at least 8 characters.");
        return;
      }
      setDirection(1);
      setCurrentStep(2);
      return;
    }

    setIsSubmitting(true);
    try {
      await register({
        email: formData.email.trim(),
        password: formData.password,
        name: formData.name.trim(),
        role: selectedRole,
        businessName:
          selectedRole === ROLES.BRAND ? formData.businessName.trim() : "",
        businessCategory: formData.businessCategory,
        creatorUsername:
          selectedRole === ROLES.CREATOR ? formData.creatorUsername.trim() : "",
      });

      setSuccess(true);
      setTimeout(() => {
        router.push(selectedRole === ROLES.CREATOR ? "/creator" : "/dashboard");
      }, 900);
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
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

      {/* Form Section */}
      <section className="flex min-h-[calc(100vh-78px)] items-center justify-center px-4 py-12">
        <div className="w-full max-w-[500px] overflow-hidden rounded-xl border border-[#DAD8D0] bg-[#F7F6F0] p-6 shadow-sm sm:p-7">
          {currentStep === 1 && (
            <Link
              href="/"
              className="mb-7 inline-flex items-center gap-3 text-sm text-[#77746C] transition hover:text-[#22201E]"
            >
              <span>←</span>
              <span>Back to Home</span>
            </Link>
          )}

          {/* Progress Section */}
          <div className="mb-6">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-[11px] font-medium uppercase tracking-[2px] text-[#77746C]">
                Step {currentStep} of 2
              </p>

              <p className="text-xs text-[#77746C]">
                {currentStep === 1
                  ? "Account Details"
                  : selectedRole === ROLES.BRAND
                    ? "Business Details"
                    : "Creator Details"}
              </p>
            </div>

            <div className="h-[3px] w-full bg-[#DAD8D0]">
              <div
                className="h-full bg-[#22201E] transition-all duration-300"
                style={{
                  width: currentStep === 1 ? "50%" : "100%",
                }}
              />
            </div>
          </div>

          {!isFirebaseConfigured && (
            <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-[#A87524]/40 bg-[#A87524]/10 p-3 text-xs text-[#7A5314]">
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
              <div>
                <p className="font-medium">Firebase Auth not configured yet</p>
                <p className="mt-0.5 text-[11px]">
                  Add <code className="font-mono">NEXT_PUBLIC_FIREBASE_*</code> keys in{" "}
                  <code className="font-mono">.env.local</code> to enable registration.
                </p>
              </div>
            </div>
          )}

          {error && (
            <div className="mb-4 flex items-start gap-2 rounded-xl border border-[#B34D45]/30 bg-[#B34D45]/10 p-3 text-xs text-[#B34D45]">
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-4 flex items-start gap-2 rounded-xl border border-[#39734D]/30 bg-[#39734D]/10 p-3 text-xs text-[#39734D]">
              <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
              <span>
                Account created! Redirecting to your dashboard...
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} autoComplete="off">
            <AnimatePresence mode="wait" initial={false}>
              {currentStep === 1 ? (
                <motion.div
                  key="step-1"
                  initial={{ x: direction * 40, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: direction * -40, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                >
                  <div className="mb-6 text-center">
                    <h2 className="text-2xl font-semibold text-[#22201E]">
                      Create your account
                    </h2>
                    <p className="mt-2 text-sm text-[#77746C]">
                      Enter your name, email and create an 8-character password to get started.
                    </p>
                  </div>

                  {/* Role Toggle */}
                  <div className="mb-6 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedRole(ROLES.BRAND)}
                      className={`flex items-center gap-3 rounded-lg border p-3 text-left transition ${
                        selectedRole === ROLES.BRAND
                          ? "border-[#22201E] bg-[#ECEAE2]"
                          : "border-[#DAD8D0] bg-transparent hover:bg-[#ECEAE2]/50"
                      }`}
                    >
                      <Building2 size={18} className="text-[#22201E]" />
                      <div>
                        <p className="text-xs font-semibold text-[#22201E]">Brand</p>
                        <p className="text-[11px] text-[#77746C]">Hire UGC creators</p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedRole(ROLES.CREATOR)}
                      className={`flex items-center gap-3 rounded-lg border p-3 text-left transition ${
                        selectedRole === ROLES.CREATOR
                          ? "border-[#22201E] bg-[#ECEAE2]"
                          : "border-[#DAD8D0] bg-transparent hover:bg-[#ECEAE2]/50"
                      }`}
                    >
                      <User size={18} className="text-[#22201E]" />
                      <div>
                        <p className="text-xs font-semibold text-[#22201E]">Creator</p>
                        <p className="text-[11px] text-[#77746C]">Collaborate with brands</p>
                      </div>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {/* Name */}
                    <div>
                      <label className="mb-2 block text-sm font-medium text-[#22201E]">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        autoComplete="off"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                        className="w-full rounded-lg border border-[#D5D1C5] bg-transparent px-4 py-3 text-sm text-[#22201E] outline-none placeholder:text-[#99958B] focus:border-[#22201E]"
                      />
                    </div>

                    {/* Email Address */}
                    <div>
                      <label className="mb-2 block text-sm font-medium text-[#22201E]">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        autoComplete="off"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        required
                        className="w-full rounded-lg border border-[#D5D1C5] bg-transparent px-4 py-3 text-sm text-[#22201E] outline-none placeholder:text-[#99958B] focus:border-[#22201E]"
                      />
                    </div>

                    {/* Create Password (8 characters) */}
                    <div>
                      <label className="mb-2 block text-sm font-medium text-[#22201E]">
                        Create a password
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          name="password"
                          autoComplete="new-password"
                          value={formData.password}
                          onChange={handleChange}
                          placeholder="Enter your password"
                          minLength={8}
                          required
                          className="w-full rounded-lg border border-[#D5D1C5] bg-transparent py-3 pl-4 pr-10 text-sm text-[#22201E] outline-none placeholder:text-[#99958B] focus:border-[#22201E]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label={showPassword ? "Hide password" : "Show password"}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#77746C] hover:text-[#22201E]"
                        >
                          {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                        </button>
                      </div>
                      <p className="mt-2 text-xs text-[#99958B]">
                        Password must be at least 8 characters.
                      </p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="step-2"
                  initial={{ x: direction * 40, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: direction * -40, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                >
                  <div className="mb-6">
                    <h2 className="text-2xl font-semibold text-[#22201E]">
                      {selectedRole === ROLES.BRAND
                        ? "Tell us about your brand"
                        : "Tell us about your creator profile"}
                    </h2>
                    <p className="mt-2 text-sm text-[#77746C]">
                      {selectedRole === ROLES.BRAND
                        ? "Share your brand name and business category to enter your dashboard."
                        : "Share your creator handle and niche category to enter your studio."}
                    </p>
                  </div>

                  <div className="space-y-5">
                    {selectedRole === ROLES.BRAND ? (
                      <div>
                        <label className="mb-2 block text-sm font-medium text-[#22201E]">
                          Brand Name
                        </label>
                        <input
                          type="text"
                          name="businessName"
                          value={formData.businessName}
                          onChange={handleChange}
                          placeholder="Enter your brand name"
                          required
                          className="w-full rounded-lg border border-[#D5D1C5] bg-transparent px-4 py-3 text-sm text-[#22201E] outline-none placeholder:text-[#99958B] focus:border-[#22201E]"
                        />
                      </div>
                    ) : (
                      <div>
                        <label className="mb-2 block text-sm font-medium text-[#22201E]">
                          Creator Handle / Username
                        </label>
                        <input
                          type="text"
                          name="creatorUsername"
                          value={formData.creatorUsername}
                          onChange={handleChange}
                          placeholder="@yourhandle"
                          required
                          className="w-full rounded-lg border border-[#D5D1C5] bg-transparent px-4 py-3 text-sm text-[#22201E] outline-none placeholder:text-[#99958B] focus:border-[#22201E]"
                        />
                      </div>
                    )}

                    <div>
                      <label className="mb-2 block text-sm font-medium text-[#22201E]">
                        Business Category
                      </label>
                      <select
                        name="businessCategory"
                        value={formData.businessCategory}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-[#D5D1C5] bg-[#F7F6F0] px-4 py-3 text-sm text-[#22201E] outline-none focus:border-[#22201E]"
                      >
                        <option value="" disabled>
                          Select your category
                        </option>
                        {categories.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Buttons matching /find-your-creator */}
            <div className="mt-8 flex items-center justify-between gap-4">
              {currentStep === 2 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="rounded-lg border border-[#DAD8D0] px-6 py-3 text-sm font-medium text-[#22201E] transition hover:bg-[#ECEAE2]"
                >
                  ← Back
                </button>
              ) : (
                <div />
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-lg bg-[#22201E] px-8 py-3 text-sm font-medium text-[#F7F6F0] transition hover:opacity-90 disabled:opacity-60"
              >
                {currentStep === 1
                  ? "Continue →"
                  : isSubmitting
                    ? "Creating Account..."
                    : "Create Account"}
              </button>
            </div>
          </form>

          <div className="mt-6 border-t border-[#DAD8D0] pt-4 text-center text-xs text-[#77746C]">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-[#22201E] hover:underline">
              Sign In
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
