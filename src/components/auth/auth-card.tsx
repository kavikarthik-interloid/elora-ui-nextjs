import type { ReactNode } from "react";

type AuthCardProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
};

export default function AuthCard({
  title,
  subtitle,
  children,
  footer,
}: AuthCardProps) {
  return (
    <section className="flex w-full items-center justify-center py-6 sm:py-8 lg:py-10">
      <div className="flex h-fit w-full max-w-2xl flex-col rounded-3xl border border-white px-5 py-6 shadow-[0_0_20px_0_#0000000D] sm:px-10 sm:py-10 md:px-15 xl:px-25">
        <div className="flex flex-col items-center gap-3 text-center">
          <h1 className="font-cormorant text-[26px] leading-tight text-primary md:text-[30px] xl:text-[34px]">
            {title}
          </h1>
          <p className="font-inter text-xs font-medium text-secondary md:text-sm xl:text-base">
            {subtitle}
          </p>
        </div>
        {children}
        {footer}
      </div>
    </section>
  );
}
