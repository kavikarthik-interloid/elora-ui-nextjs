import AuthCard from "@/components/auth/auth-card";
import FloatingInput from "@/components/auth/floating-input";
import MoveLeftIcon from "@/components/icons/move-left";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ForgotPasswordForm() {
  return (
    <AuthCard
      title="Forgot password"
      subtitle="We will send you an email to reset your password."
      footer={
        <Link
          href="/login"
          className="mt-8 flex cursor-pointer items-center justify-center gap-3"
        >
          <span className="flex items-center text-center font-inter text-xs leading-7 text-secondary animated-underline hover:text-primary xl:text-base">
            <MoveLeftIcon />
            Back to Login
          </span>
        </Link>
      }
    >
      <form className="mt-15 flex flex-col" autoComplete="off" noValidate>
        <div className="flex flex-col gap-6.5">
          <FloatingInput
            id="email"
            name="email"
            type="email"
            label="Email Address"
            autoComplete="new-password"
          />
          <div className="flex justify-center">
            <Button
              type="submit"
              variant="fill"
              className="w-full h-10 md:h-11.25 flex justify-center font-inter items-center rounded-full py-4 text-sm md:text-base xl:text-lg font-medium"
            >
              Reset Password
            </Button>
          </div>
        </div>
      </form>
    </AuthCard>
  );
}
