// All site copy lives here. Everything marked PLACEHOLDER is starter text:
// replace it with real Blue Lake Management content before launch.

export const site = {
  url: "https://bluelakemanagement.com",
  name: "Blue Lake Management",
  shortName: "Blue Lake",
  email: "hello@bluelakemanagement.com", // forwarded by ImprovMX
  repo: "https://github.com/gfilippini83/blm-ui",
};

export type Service = { title: string; body: string };

export const content = {
  /** PLACEHOLDER: one-line positioning statement for the hero. */
  tagline: "Steady, hands-on management for the things you care about.",

  /** PLACEHOLDER: short hero paragraph. */
  lede: "Blue Lake Management takes care of the day-to-day so you can focus on the big picture: clear communication, careful oversight and dependable follow-through.",

  /** PLACEHOLDER: shown on /services/ and summarised on the home page. */
  services: [
    {
      title: "Operations",
      body: "Day-to-day coordination, vendors and schedules handled end to end, with a single point of contact.",
    },
    {
      title: "Planning",
      body: "Practical plans and budgets built around your goals, revisited as things change.",
    },
    {
      title: "Reporting",
      body: "Regular, plain-language updates so you always know where things stand.",
    },
  ] satisfies Service[],

  /** PLACEHOLDER: "How we work" principles on the home page. */
  principles: [
    { title: "Clear", body: "Plain answers, written down, with no surprises." },
    { title: "Responsive", body: "Questions get answered quickly by someone who knows your account." },
    { title: "Accountable", body: "We own the outcome and follow through until it's done." },
  ] satisfies Service[],

  /** PLACEHOLDER: /about/ page. */
  about: [
    "Blue Lake Management was founded on a simple idea: the people you trust with your affairs should be easy to reach, easy to understand and genuinely invested in getting things right.",
    "We keep our client list small on purpose, so every client gets direct attention rather than a ticket number.",
  ],
};
