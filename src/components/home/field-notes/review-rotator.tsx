"use client";

import { useEffect, useState } from "react";
import Image, { StaticImageData } from "next/image";
import QuoteIcon from "@/components/icons/quote";
import { cn } from "cn";

const DURATION = 4000;

type Review = {
  id: number;
  name: string;
  age: string;
  place: string;
  city: string;
  review: string;
  problem: string;
  image: StaticImageData;
};

export function ReviewRotator({ reviews }: { reviews: Review[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % reviews.length);
    }, DURATION);
    return () => clearInterval(timer);
  }, [reviews.length]);

  return (
    <div className="h-full w-full flex flex-col justify-center items-center">
      <div className="grid w-full justify-items-center">
        {reviews.map((reviewer, i) => (
          <div
            key={reviewer.id}
            aria-hidden={i !== index}
            className={cn(
              "col-start-1 row-start-1 min-w-0 w-full transition-all ease-out max-w-83.75 md:max-w-132 lg:max-w-200",
              i === index
                ? "translate-y-0 opacity-100 duration-700 delay-700"
                : "pointer-events-none translate-y-8 opacity-0 duration-700 delay-0",
            )}
          >
            <div className="w-full pt-20 lg:pb-12.75">
              <div className="absolute left-1/2 top-0 z-10 size-31.25 -translate-x-1/2 overflow-hidden rounded-full">
                <Image
                  src={reviewer.image}
                  alt={reviewer.name}
                  fill
                  sizes="125px"
                  className={cn(
                    "object-cover object-[center_-15%] scale-190 ",
                    reviewer.id === 2 &&
                      "translate-y-8 translate-x-2 scale-160",
                    reviewer.id === 3 && "translate-y-5  scale-160",
                  )}
                />
              </div>
              <div className="glass-btn relative flex flex-col rounded-[25px]! px-6 pb-10 pt-6 md:pb-21.5">
                <div className="relative flex w-full items-end justify-end">
                  <QuoteIcon className="absolute -left-3 h-10 w-10 text-card/70 rotate-181" />
                  <span className="text-right font-inter text-xs lg:text-base font-medium leading-[100%] uppercase tracking-[0.15em] text-white/60">
                    {reviewer.problem}
                  </span>
                </div>
                <div className="flex flex-col pt-3 items-center gap-3 text-center font-inter text-sm lg:text-[22px] text-white">
                  <p>
                    {reviewer.name}., {reviewer.age}
                  </p>
                  <p>
                    {reviewer.place}, {reviewer.city}
                  </p>
                </div>
                <p className="pt-10 wrap-break-word text-wrap text-center font-cormorant text-[26px] xl:text-[40px] font-medium leading-[100%] text-white">
                  &ldquo;{reviewer.review}&rdquo;
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-center gap-2" aria-hidden="true">
        {reviews.map((review, i) => (
          <span
            key={review.id}
            className={cn(
              "relative h-2 overflow-hidden rounded-full bg-white/30 transition-[width] duration-500 ease-out",
              i === index ? "w-8" : "w-2",
            )}
          >
            {i === index && (
              <span
                key={index}
                className="review-progress absolute inset-0 origin-left rounded-full bg-white"
              />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
