import balanceDropdownImage from "@/assets/balance-transparent.png";
import balancePackshot from "@/assets/balance.png";
import energyDropdownImage from "@/assets/energy-transparent.png";
import energyPackshot from "@/assets/energy.png";
import moodDropdownImage from "@/assets/mood-transparent.png";
import moodPackshot from "@/assets/mood.png";
import sleepDropdownImage from "@/assets/sleep-transparent.png";
import sleepPackshot from "@/assets/sleep.jpg";
import type { StaticImageData } from "next/image";

type ProductBenefit = {
  label: string;
};

export type Product = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  billingCycle: "monthly";
  benefits: ProductBenefit[];
  packshot: StaticImageData;
  dropdownImage: StaticImageData;
  href: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Sleep",
    category: "Sleep & Recovery",
    description: "Restorative Night Formula",
    price: 52,
    billingCycle: "monthly",
    benefits: [
      { label: "Falls asleep faster" },
      { label: "Stays asleep longer" },
      { label: "Reduces night sweats" },
    ],
    packshot: sleepPackshot,
    dropdownImage: sleepDropdownImage,
    href: "/coming-soon",
  },
  {
    id: 2,
    name: "Energy",
    category: "Energy & Metabolism",
    description: "Metabolism + Vitality",
    price: 54,
    billingCycle: "monthly",
    benefits: [
      { label: "Sustained energy" },
      { label: "Metabolic support" },
      { label: "Reduces fatigue" },
    ],
    packshot: energyPackshot,
    dropdownImage: energyDropdownImage,
    href: "/coming-soon",
  },
  {
    id: 3,
    name: "Mood",
    category: "Mood & Mind",
    description: "Daily Emotional Equilibrium",
    price: 55,
    billingCycle: "monthly",
    benefits: [
      { label: "Stabilizes mood" },
      { label: "Reduces anxiety" },
      { label: "Eases irritability" },
    ],
    packshot: moodPackshot,
    dropdownImage: moodDropdownImage,
    href: "/coming-soon",
  },
  {
    id: 4,
    name: "Balance",
    category: "Hormonal Balance",
    description: "Hormonal Foundation",
    price: 56,
    billingCycle: "monthly",
    benefits: [
      { label: "Eases hot flashes" },
      { label: "Reduces night sweats" },
      { label: "Supports cycle" },
    ],
    packshot: balancePackshot,
    dropdownImage: balanceDropdownImage,
    href: "/coming-soon",
  },
];
