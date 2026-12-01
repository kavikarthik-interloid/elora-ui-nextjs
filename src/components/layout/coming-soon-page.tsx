import Link from "next/link";
import { buttonVariants } from "../ui/button";

type ComingSoonPageProps = {
  title?: string;
  description?: string;
};

export default function ComingSoonPage({
  title = "Something good is on its way.",
  description = "We're preparing this page and will be ready to welcome you soon.",
}: ComingSoonPageProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-5 py-20 text-foreground">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <Link
          href="/home"
          className="font-quantify text-3xl font-bold text-primary"
        >
          Elora.
        </Link>
        <p className="mt-14 font-inter text-sm font-medium uppercase tracking-[0.2em] text-primary">
          Coming soon
        </p>
        <h1 className="mt-4 font-cormorant text-5xl font-medium leading-tight md:text-7xl">
          {title}
        </h1>
        <p className="mt-5 max-w-xl font-inter text-base leading-7 text-foreground/75 md:text-lg">
          {description}
        </p>
        <Link
          href="/home"
          className={buttonVariants({
            variant: "fill",
            className:
              "mt-9 inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 font-inter text-base font-medium text-white transition-colors hover:bg-primary/90",
          })}
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
