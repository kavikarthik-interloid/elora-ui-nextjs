import { cn } from "cn";
import Image, { StaticImageData } from "next/image";

export type Journal = {
  id: number;
  order: string;
  title: string;
  subtitle: string;
  image: StaticImageData;
};

export type JournalCardProps = {
  journal: Journal;
};

const lgPlacement: Record<number, string> = {
  1: "lg:col-span-7 lg:col-start-1 lg:row-start-1",
  2: "lg:col-span-5 lg:col-start-8 lg:row-start-1",
  3: "lg:col-span-5 lg:col-start-1 lg:row-start-2",
  4: "lg:col-span-7 lg:col-start-6 lg:row-start-2",
};

export default function JournalCard({ journal }: JournalCardProps) {
  const isShort = journal.id === 1 || journal.id === 4;
  const imageSizes = isShort
    ? "(min-width: 1280px) calc(58.333vw - 123px), (min-width: 1024px) calc(58.333vw - 54.5px), (min-width: 768px) calc(50vw - 51px), calc(100vw - 40px)"
    : "(min-width: 1280px) calc(41.667vw - 93px), (min-width: 1024px) calc(41.667vw - 43.5px), (min-width: 768px) calc(50vw - 51px), calc(100vw - 40px)";

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-[22px] bg-background",
        isShort ? "h-55.75" : "h-80.75",
        "lg:h-100 xl:h-168.75 2xl:h-180",
        lgPlacement[journal.id],
      )}
    >
      <Image
        src={journal.image}
        alt={journal.title}
        fill
        sizes={imageSizes}
        className="object-cover  transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180.26deg,rgba(0,0,0,0)_27.01%,rgba(0,0,0,0.4)_99.77%)]" />
      <span className="absolute top-2.25 left-5.25 xl:left-8.25 xl:top-6.5 font-cormorant text-[32px] xl:text-[70px] xl:font-medium leading-7 text-primary">
        {journal.order}
      </span>
      <span className="absolute bottom-4 left-5 xl:bottom-11.5 xl:left-8.25 font-cormorant text-2xl xl:text-[45px] font-medium leading-7 xl:leading-14.75  text-white transition-transform duration-300 group-hover:-translate-y-8">
        {journal.title}
      </span>
      <span className="absolute bottom-4 left-5 xl:bottom-7.5 xl:left-8.25 font-inter text-xs xl:text-[20px] font-medium leading-7 text-white/60 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        {journal.subtitle}
      </span>
    </div>
  );
}
