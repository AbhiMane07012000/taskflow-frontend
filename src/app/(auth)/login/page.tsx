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
import { getCurrentUser, loginUser } from "@/lib/auth";
import { getErrorMessage } from "@/lib/error-message";

const loginSchema = z.object({
  email: z.email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password."),
});

type LoginValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { authError, isAuthenticated, isLoading, login } = useAuth();
  const [formError, setFormError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
  });

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, isLoading, router]);

  async function onSubmit(values: LoginValues) {
    setFormError(null);

    try {
      const { accessToken } = await loginUser(values);
      const { user } = await getCurrentUser(accessToken);
      login(user, accessToken);
      router.replace("/dashboard");
    } catch (error) {
      setFormError(getErrorMessage(error, "Unable to sign in."));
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
              Welcome back
            </h1>
            <p className="mt-1 text-[15px] leading-6 text-[#49445A]">
              Sign in to continue to your workspace.
            </p>
          </div>
        </header>

        {(formError || authError) && (
          <p
            className="rounded border border-[#BA1A1A]/25 bg-[#BA1A1A]/5 px-3 py-2 text-sm leading-5 text-[#BA1A1A]"
            role="alert"
          >
            {formError ?? authError}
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
                autoComplete="current-password"
                placeholder="Your password"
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
            {isSubmitting ? "Signing in..." : "Sign in"}
          </Button>
        </form>

        <footer className="border-t border-[#E7DFF4] pt-4 text-center">
          <p className="text-sm text-[#1D192D]">
            Don&apos;t have an account?{" "}
            <Link
              className="ml-1 font-medium underline-offset-4 hover:underline"
              href="/register"
            >
              Create one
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
        MULTI-TENANT WORKSPACES <span className="px-1">·</span> ROLE-BASED ACCESS
      </p>
    </main>
  );
}
