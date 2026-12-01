"use client";

import AuthCard from "@/components/auth/auth-card";
import FloatingInput from "@/components/auth/floating-input";
import SocialAuthButtons from "@/components/auth/social-auth-buttons";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function RegisterForm() {
  return (
    <AuthCard
      title="Begin Your Journey"
      subtitle="Create an account to track your personalized protocol."
      footer={
        <div className="flex flex-wrap justify-center gap-2 pt-11.5 text-center text-sm xl:text-lg">
          <span className="text-secondary">Already have an account?</span>
          <Link href="/login" className="text-primary animated-underline">
            Sign In
          </Link>
        </div>
      }
    >
      <form className="mt-15 flex flex-col" autoComplete="off" noValidate>
        <div className="flex flex-col gap-6.5">
          <FloatingInput
            id="fullName"
            name="fullName"
            type="text"
            label="Full Name"
            autoComplete="new-password"
          />
          <FloatingInput
            id="email"
            name="email"
            type="email"
            label="Email Address"
            autoComplete="new-password"
          />
          <FloatingInput
            id="password"
            name="password"
            type="password"
            label="Password"
            autoComplete="new-password"
          />
          <div className="flex justify-center">
            <Button
              type="submit"
              variant="fill"
              className="w-full h-10 md:h-11.25 flex justify-center font-inter items-center rounded-full py-4 text-sm md:text-base xl:text-lg font-medium"
            >
              Create Account
            </Button>
          </div>
        </div>
      </form>
      <SocialAuthButtons />
    </AuthCard>
  );
}
