"use client";
import AuthCard from "@/components/auth/auth-card";
import FloatingInput from "@/components/auth/floating-input";
import SocialAuthButtons from "@/components/auth/social-auth-buttons";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push("/home");
  };
  return (
    <AuthCard
      title="Welcome back"
      subtitle="Log in to manage your protocol and subscriptions."
      footer={
        <div className="flex flex-wrap justify-center gap-2 pt-11.5 text-center text-sm xl:text-lg">
          <span className="text-secondary"> New to Elora?</span>
          <Link href="/register" className="text-primary animated-underline">
            Begin your journey
          </Link>
        </div>
      }
    >
      <form
        className="mt-15 flex flex-col"
        autoComplete="off"
        noValidate
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col gap-6.5">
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
          <div className="flex justify-end ">
            <Link
              href="/forgot-password"
              className="text-xs xl:text-base text-secondary hover:text-primary animated-underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="flex justify-center">
            <Button
              type="submit"
              variant="fill"
              className="w-full h-10 md:h-11.25 flex justify-center font-inter items-center rounded-full py-4 text-sm md:text-base xl:text-lg font-medium"
            >
              Sign In
            </Button>
          </div>
        </div>
      </form>
      <SocialAuthButtons />
    </AuthCard>
  );
}
