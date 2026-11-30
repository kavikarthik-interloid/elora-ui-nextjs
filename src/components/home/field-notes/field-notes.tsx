import { fieldNotes } from "@/data/field-notes";
import { ReviewRotator } from "./review-rotator";

export default function FieldNotes() {
  return (
    <section className="px-5 bg-card pt-9.25 pb-10.25 md:px-11.25 xl:px-26 lg:flex lg:w-full lg:h-full lg:gap-10 xl:gap-51.5">
      <div className="flex flex-col lg:w-1/2 lg:justify-center">
        <div>
          <span className="font-inter text-sm lg:text-base font-medium uppercase leading-[100%] tracking-[0.15em] text-white/60">
            Field Notes
          </span>
          <h1 className="font-cormorant text-[36px] xl:text-[64px] font-medium leading-[100%] tracking-normal text-white pt-5.25">
            Fifty thousand <em>quiet</em> transformations.
          </h1>
          <p className="font-inter text-[17px] xl:text-[22px] font-normal leading-[170%] tracking-normal text-white pt-5">
            Real letters from women who have found their way back to themselves
            through Elora&apos;s protocols. Edited for length, never for
            sentiment.
          </p>
        </div>
      </div>
      <div className="h-full pt-13.5 lg:w-1/2">
        <ReviewRotator reviews={fieldNotes} />
      </div>
    </section>
  );
}
