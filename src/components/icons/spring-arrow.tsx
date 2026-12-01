import { cn } from "cn";
import { motion } from "motion/react";

export default function SpringArrowIcon({ className }: { className?: string }) {
  return (
    <motion.div
      className={cn("text-foreground", className)}
      whileHover={{ scale: 1.15 }}
      transition={{ type: "spring", stiffness: 400, damping: 12, mass: 0.6 }}
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 23" fill="none">
        <path
          d="M18.6165 21.3996C16.1586 22.0613 7.92275 23.5328 7.74624 18.5966C7.69625 17.1985 9.27258 14.9322 10.9434 15.7227C13.1713 16.7767 10.8613 19.5464 9.3448 19.8739C5.34971 20.7366 1.73287 16.6426 0.730305 13.2213C-0.111633 10.3482 0.569164 7.19805 1.60064 4.47534C2.08449 3.19815 3.05433 2.32617 3.58996 1.12243C4.41861 -0.739791 2.38859 1.29814 1.36973 1.74334C-0.712093 2.65301 2.71417 1.28058 3.43011 0.962768C4.61137 0.438391 5.11915 3.62881 5.50823 4.79467"
          strokeWidth="0.702505"
          strokeLinecap="round"
          stroke="currentColor"
        />
      </svg>
    </motion.div>
  );
}
