import { claim } from "./claims";

export type MythCard = {
  id: string;
  prompt: string;
  claimId: string;
};

export const mythCards: MythCard[] = [
  {
    id: "hug",
    prompt: "Can you get HIV from hugging or ordinary contact?",
    claimId: "transmission-casual",
  },
  {
    id: "food",
    prompt: "Does sharing food or utensils spread HIV?",
    claimId: "transmission-food",
  },
  {
    id: "condoms",
    prompt: "Do condoms help prevent HIV?",
    claimId: "prevention-condoms",
  },
  {
    id: "prep-pep",
    prompt: "What are PrEP and PEP?",
    claimId: "prep-pep",
  },
  {
    id: "art-uu",
    prompt: "What do ART and U=U mean?",
    claimId: "art-uu",
  },
  {
    id: "symptoms",
    prompt: "Can you tell someone’s HIV status by appearance?",
    claimId: "appearance-not-status",
  },
  {
    id: "hiv-aids",
    prompt: "Are HIV and AIDS the same thing?",
    claimId: "hiv-vs-aids",
  },
];

export function mythAnswer(claimId: string): string {
  return claim(claimId).statement;
}

export type StoryCard = {
  id: string;
  title: string;
  quote: string;
  stigma: string;
  respectful: string;
  avoid: string;
  action: string;
};

export const storyCards: StoryCard[] = [
  {
    id: "young-man",
    title: "A young man",
    quote: "If I go get tested, people will think I’m weak.",
    stigma:
      "Pressure to appear “strong” can delay preventive care and testing.",
    respectful:
      "Testing is responsible. Wanting clarity about your health is strength, not weakness.",
    avoid: "Don’t joke that only “promiscuous” people get tested.",
    action:
      "Offer to help find a confidential clinic and go with them if they want company—without prying.",
  },
  {
    id: "young-woman",
    title: "A young woman",
    quote: "Will they still see me as a good person if I ask about HIV?",
    stigma:
      "Judgment around sexuality, motherhood, and “respectability” can silence questions.",
    respectful:
      "Asking about prevention and testing is caring for yourself and others. Your worth is not up for debate.",
    avoid:
      "Don’t imply that seeking sexual health care means someone is “dirty” or irresponsible.",
    action:
      "Share sourced facts and official directory options privately. Respect confidentiality always.",
  },
  {
    id: "lgbtqia",
    title: "An LGBTQIA+ student",
    quote: "Will the clinic even respect who I am?",
    stigma:
      "Fear of prejudice or non-affirming care can block access to testing and prevention.",
    respectful:
      "You deserve affirming, confidential care. Your identity does not make you less entitled to health services.",
    avoid:
      "Don’t out someone or treat LGBTQIA+ identity as a punchline when talking about HIV.",
    action:
      "Help look for youth-friendly or affirming providers and official directories together.",
  },
  {
    id: "trans",
    title: "A transgender youth",
    quote: "I’d rather skip the check-up than be misgendered.",
    stigma:
      "Fear of being misgendered or discriminated against keeps many transgender people away from clinics.",
    respectful:
      "Correct names and pronouns are basic dignity. Health care should not require you to erase yourself.",
    avoid:
      "Don’t deadname, misgender, or frame transgender people as the “cause” of HIV.",
    action:
      "Practice using affirmed names/pronouns and help locate providers known for respectful care.",
  },
];

export const careCards: Array<{
  letter: string;
  title: string;
  claimId: string | null;
  bodyLead: string;
}> = [
  {
    letter: "C",
    title: "Check your status",
    claimId: "consent-15",
    bodyLead: "Find voluntary and confidential testing.",
  },
  {
    letter: "A",
    title: "Advocate facts, not fear",
    claimId: null,
    bodyLead:
      "Correct misinformation respectfully—online or in person. Myths thrive in silence.",
  },
  {
    letter: "R",
    title: "Respect every story",
    claimId: null,
    bodyLead:
      "HIV does not define a person. Choose compassion regardless of gender, orientation, or status.",
  },
  {
    letter: "E",
    title: "Empower one another",
    claimId: null,
    bodyLead:
      "Help people find care without judgment. Safe spaces start with people, not places.",
  },
];
