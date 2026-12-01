import SmallMoveRightIcon from "@/components/icons/small-move-right";
import { journalHealth } from "@/data/journal-menu";
import Link from "next/link";
import JournalCard from "./journal-card";

export default function HomeJournal() {
  return (
    <section className="px-5 md:px-10.25 xl:px-25 md:pb-24.25 xl:pb-46">
      <div className="flex flex-col lg:flex-row gap-6 md:gap-10 lg:justify-between">
        <div className="flex flex-col">
          <span className="font-inter font-medium text-sm lg:text-base leading-[100%] tracking-[0.15em] uppercase text-primary">
            The Journal
          </span>
          <h2 className="font-cormorant font-medium text-[36px] xl:text-[64px] leading-[100%] pt-5.25 w-full md:w-[55%] lg:w-[55%]">
            Quiet, considered <em>writing</em> on hormonal health.
          </h2>
        </div>
        <Link
          href="/coming-soon"
          className="group animated-underline-swap inline-flex w-fit gap-2 cursor-pointer lg:justify-end lg:items-end font-inter font-medium text-base lg:text-lg leading-7 hover:text-primary"
        >
          <span>All articles</span>
          <SmallMoveRightIcon className="size-2.5 rotate-40 transition-transform duration-500 group-hover:rotate-0 relative top-2.5  lg:-top-2" />
        </Link>
      </div>
      <div className="grid w-full grid-cols-1 gap-5 pt-13 pb-9 md:grid-cols-2 md:pt-21.25 lg:grid-cols-12 lg:gap-4">
        <div className="flex flex-col gap-5 md:gap-4 lg:contents">
          {journalHealth
            .filter((j) => j.id === 1 || j.id === 3)
            .map((journal) => (
              <JournalCard key={journal.id} journal={journal} />
            ))}
        </div>
        <div className="flex flex-col gap-5 md:gap-4 lg:contents">
          {journalHealth
            .filter((j) => j.id === 2 || j.id === 4)
            .map((journal) => (
              <JournalCard key={journal.id} journal={journal} />
            ))}
        </div>
      </div>
    </section>
  );
}
