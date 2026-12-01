import Image from "next/image";
import SleepImage from "@/assets/sleep3.png";
import QuoteIcon from "@/components/icons/quote";
import StarIcon from "@/components/icons/star";
import TickIcon from "@/components/icons/tick";
import { buttonVariants } from "@/components/ui/button";
import MoveRightIcon from "@/components/icons/move-right";
import frame from "@/assets/Frame.svg";
import SpringArrowIcon from "@/components/icons/spring-arrow";
import Link from "next/link";

export const benefits = [
  {
    label: "Falls asleep faster",
  },
  {
    label: "Stays asleep longer",
  },
  {
    label: "Reduces night sweats",
  },
  {
    label: "Calms nervous system",
  },
];

export default function SleepFeature() {
  return (
    <section className="p-6.25 md:pt-10 pb-15.25 md:px-20.5 md:pb-22.75 lg:flex lg:gap-22.5 xl:px-25 xl:pb-45.5">
      <div className="relative pb-25 lg:w-1/2">
        <div className="relative h-89.25 sm:h-130 md:h-137.5 xl:h-195.75 rounded-[22px] bg-background overflow-hidden">
          <Image
            src={SleepImage}
            alt="SleepImage"
            fill
            sizes="(min-width: 1280px) calc((100vw - 200px) / 2), (min-width: 1024px) calc((100vw - 164px) / 2), (min-width: 768px) calc(100vw - 164px), calc(100vw - 50px)"
            className="object-cover rounded-[22px] md:scale-100"
          />
        </div>
        <div className="bg-card absolute bottom-0 px-3.5 py-4 xl:py-6.5 xl:px-6 -right-3 text-white h-35 w-42.75 md:w-56.25 md:h-46 xl:w-68 xl:h-55.5 md:-bottom-10 md:-right-10 rounded-[15px]">
          <SpringArrowIcon className="absolute spring-icon w-4.5 h-5.25 -left-7 top-12 xl:top-25" />
          <QuoteIcon className="absolute -left-1 text-white -top-1 w-5 h-5 md:w-7 md:h-7 md:-top-2.5 lg:w-8.25 lg:h-8.25" />
          <div className="flex gap-1 items-center">
            <StarIcon className="size-2.5 md:size-3 lg:size-3.5" />
            <span className="font-inter text-[10px] xl:text-sm md:text-xs leading-[170%]">
              4.9 rating from 135 reviews
            </span>
          </div>
          <span className="font-inter text-[12px] md:text-sm xl:text-lg leading-[170%] relative top-4.25 md:top-5.5 xl:top-6.5">
            &quot;I finally sleep through the night again.&quot;
          </span>
          <div className="relative pt-5 md:pt-10 flex justify-end">
            <Image
              src={frame}
              alt="frame"
              className="object-cover w-25 h-7 relative left-6 md:w-32.75 md:h-9 xl:w-50 xl:h-12 xl:left-12"
            />
          </div>
        </div>
      </div>
      <div className="pt-5.75 md:pt-11 lg:w-1/2">
        <div>
          <span className="font-inter font-medium text-[14px] xl:text-base leading-[100%] tracking-[0.15em] uppercase text-primary">
            Featured · No. 01
          </span>
          <h2 className="font-cormorant font-medium text-[36px] xl:text-[64px] leading-[100%] pt-5.25 lg:pt-5">
            Sleep, <em>restored.</em>
          </h2>
          <p className="font-inter  text-[17px] xl:text-[22px] leading-[170%] pt-5.5">
            A clinically-formulated blend designed to support deep,
            uninterrupted sleep through the hormonal shifts of perimenopause and
            menopause.
          </p>
        </div>
        <ul className="grid grid-cols-2 pt-6.25 md:pt-7.5 md:gap-y-3.5 xl:gap-y-2 xl:pt-12.25 xl:text-lg">
          {benefits.map((benefit) => (
            <li
              key={benefit.label}
              className="flex items-center gap-1.5 xl:gap-3.25 w-full"
            >
              <TickIcon />
              <span className="font-inter text-[13px] md:text-[15px] leading-[170%] ">
                {benefit.label}
              </span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between md:justify-start md:gap-11 pt-11.75 md:pt-17.5 xl:pt-19.25">
          <Link
            href="/coming-soon"
            className={buttonVariants({
              variant: "fill",
              className:
                "font-inter text-base lg:text-lg font-medium leading-7 md:px-7 lg:px-9 text-center px-5 h-12.5 border-0! hover:border! focus-visible:border-0! shadow-[0px_2px_15px_0px_rgba(175,125,40,0.5)]",
            })}
          >
            <span className="flex gap-3 items-center">
              Shop Sleep
              <MoveRightIcon className="group-hover/button:-rotate-45 transition-normal duration-500" />
            </span>
          </Link>
          <div className="flex flex-col items-end">
            <p className="text-base md:text-lg lg:text-[20px] leading-[170%]">
              <span>$52</span>
              <span className="font-cormorant">/month</span>
            </p>
            <span className="font-inter text-[10px] lg:text-sm md:text-xs leading-[170%] uppercase tracking-[0.15em] text-muted-foreground">
              Subscribe &amp; save
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
