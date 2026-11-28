type OurStats = {
  id: number;
  researchCount: string;
  caption: string;
  border?: boolean;
};

type Procedure = {
  id: number;
  order: string;
  title: string;
  description: string;
};

export const ourStats: OurStats[] = [
  {
    id: 1,
    researchCount: "127",
    caption: "Clinical studies referenced",
    border: true,
  },
  {
    id: 2,
    researchCount: "14",
    caption: "Physician advisors",
    border: true,
  },
  {
    id: 3,
    researchCount: "06",
    caption: "Active patents ",
  },
  {
    id: 4,
    researchCount: "100%",
    caption: "Third-party tested",
  },
];

export const procedure: Procedure[] = [
  {
    id: 1,
    order: "01",
    title: "Sourced with intention",
    description:
      "We work directly with patented ingredient houses — KSM-66®, affron®, BCE® — selected for their clinical pedigree, not their price.",
  },
  {
    id: 2,
    order: "02",
    title: "Tested, then tested again",
    description:
      "Every batch undergoes independent third-party verification for potency, purity, and heavy metals. Certificates of Analysis are public.",
  },
  {
    id: 3,
    order: "03",
    title: "Reviewed by physicians",
    description:
      "Our advisory board of OB-GYNs and endocrinologists reviews every formula change, every study, every claim.",
  },
];
