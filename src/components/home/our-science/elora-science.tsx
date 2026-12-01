import Image from "next/image";
import Link from "next/link";
import MedicinePrepare1 from "@/assets/medicine-procedure1.jpg";
import MedicinePrepare2 from "@/assets/medicine-procedure2.jpg";
import { cn } from "cn";
import { ourStats, procedure } from "@/data/elora-science";
import SmallMoveRightIcon from "@/components/icons/small-move-right";
import { Fragment } from "react";

export default function EloraScience() {
  return (
    <section className="bg-foreground py-10.25 pb-12.25 px-5 md:px-10 md:py-11.25 md:pb-13.75 xl:pt-20 xl:px-25.5 xl:pb-45.5">
      <div className="xl:flex gap-23.5">
        <div className="xl:w-[30%] xl:pt-23.25">
          <span className="text-primary font-inter font-medium text-[14px] xl:text-base leading-[100%] tracking-[0.15em]">
            OUR SCIENCE
          </span>
          <h2 className="font-cormorant font-medium text-4xl xl:text-[64px] text-white pt-5.25">
            Built on <em>evidence</em>, not trends.
          </h2>
          <p className="font-inter  text-[17px] xl:text-[22px] leading-[170%]  text-white pt-5.25 md:pt-6.5 md:w-[85%] xl:w-full">
            Every formula begins with a peer-reviewed body of research, is
            reviewed by our clinical advisory board, and is verified by
            independent third-party laboratories.
          </p>
          <Link
            href="/coming-soon"
            className="group animated-underline-swap underline-white pt-6 text-white inline-flex w-fit  items-end gap-3 cursor-pointer lg:justify-end lg:items-end font-inter font-medium text-base lg:text-lg leading-7 hover:text-primary"
          >
            <span className="font-inter font-medium text-base leading-7  text-center ">
              Read More
            </span>
            <SmallMoveRightIcon className="size-2.5 rotate-40 transition-transform duration-500 group-hover:rotate-0 relative bottom-2 lg:bottom-2" />
          </Link>
        </div>
        <div className="xl:w-[70%]">
          <div className="pt-10 md:py-12.75 xl:pt-0">
            <div className="relative h-61 md:h-124.5 xl:h-194 rounded-[21px] bg-background overflow-hidden">
              <Image
                src={MedicinePrepare1}
                alt="MedicinePrepare1"
                fill
                quality={100}
                sizes="auto"
                className="object-cover  object-[center_60%] xl:object-[center_60%]"
              />
            </div>
            <ul className="grid grid-cols-2 pt-6 md:pt-12.75 gap-x-7.5 md:gap-x-15.5 xl:pt-10.75">
              {ourStats.map((stats) => (
                <li
                  key={stats.id}
                  className={cn(
                    "text-white flex flex-col pt-3 md:pt-5.5 xl:pt-5.25",
                    stats.border && "pt-0 md:pt-0",
                  )}
                >
                  <span className="font-cormorant font-medium text-[36px] md:text-[48px] xl:text-[60px] leading-6.25 ">
                    {stats.researchCount}
                  </span>
                  <span
                    className={cn(
                      "font-inter font-medium text-[11.97px] md:text-sm xl:text-base  pt-2 md:pt-3.5 xl:pt-6",
                      stats.border && "pb-3",
                    )}
                  >
                    {stats.caption}
                  </span>
                  {stats.border && (
                    <div className="border border-white/10 h-0" />
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="pt-10.25 xl:pt-22.25 xl:flex xl:gap-13.5">
        <div className="relative h-61 md:h-124.5 xl:h-163 rounded-[21px] bg-background overflow-hidden xl:w-[60%]">
          <Image
            src={MedicinePrepare2}
            alt="MedicinePrepare2"
            fill
            quality={100}
            sizes="auto"
            className="object-cover object-[center_60%]"
          />
        </div>
        <ul className="pt-6 md:pt-12.5 xl:w-[40%] xl:flex xl:flex-col xl:justify-center xl:pt-0">
          {procedure.map((item, index) => (
            <Fragment key={item.id}>
              <li
                key={item.id}
                className={cn(
                  "flex gap-4.5 md:gap-4.75 pt-3",
                  item.id === 1 && "pt-0",
                )}
              >
                <span className="font-inter text-primary text-xs md:text-[15px] font-semibold leading-6.25">
                  {item.order}
                </span>
                <div className="text-white flex flex-col gap-1 md:gap-3.5">
                  <span className="font-cormorant text-[20px] md:text-[24px] xl:text-[30px] font-semibold leading-6.25">
                    {item.title}
                  </span>
                  <span className="font-inter text-[13px] md:text-sm xl:text-lg leading-6.25 pb-3 md:pb-5.5 w-[85%] xl:w-full">
                    {item.description}
                  </span>
                </div>
              </li>
              {index < procedure.length - 1 && (
                <div className="border border-white/10 h-0" />
              )}
            </Fragment>
          ))}
        </ul>
      </div>
    </section>
  );
}
