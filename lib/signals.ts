export type SignalType = {
  id: string;
  label: string;
  howToRecord: string;
};

/** Taxonomy only. An entry here is not evidence that any company is hiring. */
export const SIGNAL_TYPES: SignalType[] = [
  {
    id: "fundraising",
    label: "Recent fundraising",
    howToRecord: "Store the round, date, amount only if the source states it, and the URL. A rumor stays out of the record.",
  },
  {
    id: "product-launch",
    label: "New product launch",
    howToRecord: "Name the product, the date, and the primary source. Do not infer a sales hiring plan from a launch alone.",
  },
  {
    id: "enterprise-expansion",
    label: "Enterprise product expansion",
    howToRecord: "Quote or paraphrase the company's own statement and link it. Mark the hiring implication as inferred.",
  },
  {
    id: "new-location",
    label: "New office or Austin / Texas expansion",
    howToRecord: "Record the location and source. An Austin office is a reason to look, not an opening.",
  },
  {
    id: "sales-leadership",
    label: "New sales leadership hire",
    howToRecord: "Name the person, the title, the start or announcement date, and the source.",
  },
  {
    id: "cro",
    label: "New chief revenue officer",
    howToRecord: "Treat this as a person to research, plus a signal. Confirm the appointment before using it.",
  },
  {
    id: "team-growth",
    label: "Growing sales team",
    howToRecord: "Cite a count, a jobs page, or a statement. Several open roles can support this. One role does not prove a trend.",
  },
  {
    id: "international",
    label: "International expansion",
    howToRecord: "Record the market and source. Separate the fact of expansion from any guess about U.S. headcount.",
  },
  {
    id: "partnership",
    label: "New distribution or technology partnership",
    howToRecord: "Name both parties and the announcement. Do not assume a quota-carrying role follows.",
  },
  {
    id: "competitor",
    label: "Competitor expansion",
    howToRecord: "Record what the competitor did and why it might matter. Label the effect on the target as inferred.",
  },
  {
    id: "hiring-comments",
    label: "Executive comments about hiring",
    howToRecord: "Quote the remark, name the speaker, and link the public source. Paraphrase only in addition to the quote.",
  },
  {
    id: "gtm",
    label: "New go-to-market motion",
    howToRecord: "Describe the motion in the company's words. A new packaging or segment is not itself a job.",
  },
  {
    id: "demand",
    label: "Increasing demand",
    howToRecord: "Use a sourced indicator such as a customer announcement or usage claim. Do not invent pipeline numbers.",
  },
];
