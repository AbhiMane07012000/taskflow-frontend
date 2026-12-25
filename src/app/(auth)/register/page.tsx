"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { useAuth } from "@/components/auth-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerUser } from "@/lib/auth";
import { getErrorMessage } from "@/lib/error-message";

const registerSchema = z.object({
  username: z.string().trim().min(1, "Enter your name."),
  email: z.email("Enter a valid email address."),
  password: z.string().min(1, "Enter a password."),
});

type RegisterValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();
  const [formError, setFormError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
  });

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, isLoading, router]);

  async function onSubmit(values: RegisterValues) {
    setFormError(null);
    setSuccess(false);

    try {
      await registerUser({ ...values, role: "USER" });
      setSuccess(true);
    } catch (error) {
      setFormError(getErrorMessage(error, "Unable to create your account."));
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#FAF8FF] px-5 py-12 font-body text-[#1D192D] selection:bg-[#5104CD] selection:text-white">
      <section className="flex w-full max-w-md flex-col gap-6 rounded-lg border border-[#E7DFF4] bg-white p-6 sm:p-8">
        <header className="flex flex-col gap-4">
          <Link
            className="inline-flex self-start rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D192D]"
            href="/"
            aria-label="TaskFlow Pro home"
          >
            <Image
              src="/Logo.png"
              alt="TaskFlow Pro — Plan, Manage, Collaborate"
              width={2172}
              height={724}
              className="h-10 w-auto object-contain"
              priority
            />
          </Link>
          <div>
            <h1 className="font-display text-2xl leading-8 font-semibold tracking-tight">
              Create your account
            </h1>
            <p className="mt-1 text-[15px] leading-6 text-[#49445A]">
              Start organizing your projects and tasks.
            </p>
          </div>
        </header>

        {formError && (
          <p
            className="rounded border border-[#BA1A1A]/25 bg-[#BA1A1A]/5 px-3 py-2 text-sm leading-5 text-[#BA1A1A]"
            role="alert"
          >
            {formError}
          </p>
        )}
        {success && (
          <p
            className="rounded border border-[#E7DFF4] bg-[#F5EEFF] px-3 py-2 text-sm leading-5 text-[#1E5631]"
            role="status"
          >
            Account created.{" "}
            <Link
              className="font-medium underline-offset-4 hover:underline"
              href="/login"
            >
              Sign in
            </Link>
            .
          </p>
        )}

        <form
          className="flex flex-col gap-4"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <div className="space-y-2">
            <Label
              className="text-sm font-medium text-[#1D192D]"
              htmlFor="username"
            >
              Name
            </Label>
            <Input
              className="h-11 rounded border-[#E7DFF4] bg-white px-3 py-2.5 text-[15px] text-[#1D192D] placeholder:text-[#615B73] focus-visible:border-[#1D192D] focus-visible:ring-1 focus-visible:ring-[#1D192D]/20"
              id="username"
              autoComplete="name"
              placeholder="Your name"
              aria-invalid={Boolean(errors.username)}
              {...register("username")}
            />
            {errors.username && (
              <p className="text-sm text-[#BA1A1A]" role="alert">
                {errors.username.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label
              className="text-sm font-medium text-[#1D192D]"
              htmlFor="email"
            >
              Email
            </Label>
            <Input
              className="h-11 rounded border-[#E7DFF4] bg-white px-3 py-2.5 text-[15px] text-[#1D192D] placeholder:text-[#615B73] focus-visible:border-[#1D192D] focus-visible:ring-1 focus-visible:ring-[#1D192D]/20"
              id="email"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              aria-invalid={Boolean(errors.email)}
              {...register("email")}
            />
            {errors.email && (
              <p className="text-sm text-[#BA1A1A]" role="alert">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label
              className="text-sm font-medium text-[#1D192D]"
              htmlFor="password"
            >
              Password
            </Label>
            <div className="relative">
              <Input
                className="h-11 rounded border-[#E7DFF4] bg-white py-2.5 pr-11 pl-3 text-[15px] text-[#1D192D] placeholder:text-[#615B73] focus-visible:border-[#1D192D] focus-visible:ring-1 focus-visible:ring-[#1D192D]/20"
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Choose a password"
                aria-invalid={Boolean(errors.password)}
                {...register("password")}
              />
              <button
                className="absolute inset-y-0 right-0 inline-flex items-center justify-center rounded-r px-3 text-[#49445A] hover:text-[#1D192D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D192D]"
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((visible) => !visible)}
              >
                {showPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-sm text-[#BA1A1A]" role="alert">
                {errors.password.message}
              </p>
            )}
          </div>

          <Button
            className="mt-1 h-11 w-full rounded bg-[#1D192D] text-sm font-semibold text-[#FAF8FF] hover:bg-[#49445A] focus-visible:ring-[#1D192D]/30"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creating account..." : "Create account"}
          </Button>
        </form>

        <footer className="border-t border-[#E7DFF4] pt-4 text-center">
          <p className="text-sm text-[#1D192D]">
            Already have an account?{" "}
            <Link
              className="ml-1 font-medium underline-offset-4 hover:underline"
              href="/login"
            >
              Sign in
            </Link>
          </p>
        </footer>
      </section>
      <p className="mt-6 inline-flex items-center justify-center text-center text-[10px] font-medium tracking-[0.12em] text-[#615B73]">
        <Image
          src="/Icon.png"
          alt=""
          width={1292}
          height={1218}
          className="mr-2 size-4 object-contain"
        />
        MULTI-TENANT WORKSPACES <span className="px-1">·</span> ONE-TIME PLANS
      </p>
    </main>
  );
}
