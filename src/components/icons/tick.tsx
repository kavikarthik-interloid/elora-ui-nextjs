import { cn } from "cn";

export default function TickIcon({ className }: { className?: string }) {
  return (
    <div className={cn("", className)}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="12"
        height="10"
        viewBox="0 0 12 10"
        fill="none"
      >
        <path
          d="M0.75 6.0625C0.75 6.0625 1.8125 6.0625 3.22917 8.54167C3.22917 8.54167 7.16679 2.04837 10.6667 0.75"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#AF7D28"
        />
      </svg>
    </div>
  );
}
