export type CentreId = "strawberry" | "sector-86" | "sector-72";

export type Centre = {
  id: CentreId;
  name: string;
  location: string;
  mapUrl: string;
  image: string;
  imageAlt: string;
  schedule?: string[];
  schedulePending?: boolean;
  detailsPending?: boolean;
  description: string[];
};

export const centresPage = {
  title: "Training Centres & Classes",
  description:
    "Self-defence, taekwondo, karate, and martial arts classes in Chandigarh and Mohali at confirmed venues. Enquire for the current batch at your preferred centre.",
} as const;

export const centres: Centre[] = [
  {
    id: "strawberry",
    name: "Strawberry Field High School",
    location: "Sector 26, Chandigarh",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Extreme%20Martial%20Arts%20-%20Call%20Now%2C%20Strawberry%20Field%20High%20School%2C%20Sector%2026%2C%20Chandigarh",
    image: "/assets/centres/strawberry-class.jpg",
    imageAlt: "Martial arts class at Extreme Martial Arts, Strawberry Field High School, Sector 26, Chandigarh",
    schedule: ["Monday, Wednesday and Friday", "4–5 PM", "5–6 PM"],
    description: [
      "Kids/Children (5 to 12 years) fitness, self-defence, taekwondo, and martial arts classes in Chandigarh.",
      "The program teaches children how to stay safe, speak up, set boundaries, and make safer choices in daily life.",
    ],
  },
  {
    id: "sector-86",
    name: "Legacy Martial Arts World",
    location: "Sector 86, Mohali",
    mapUrl: "https://maps.app.goo.gl/FswjCVWdRaCSNXHo9",
    image: "/assets/centres/sector-86-class.jpg",
    imageAlt: "Kids taekwondo class on grey mats at Legacy Martial Arts World, Sector 86, Mohali",
    schedulePending: true,
    description: [
      "Self-defence, taekwondo, karate, and martial arts classes at Legacy Martial Arts World, Sector 86, Mohali — a martial arts school serving Chandigarh and Mohali families.",
      "Current class timings will be shared after confirmation.",
    ],
  },
  {
    id: "sector-72",
    name: "Legacy Tiny Warriors Playway & Activity Club",
    location: "Sector 72, Mohali (Club 72 Gym)",
    mapUrl: "https://maps.app.goo.gl/tKC9WUFSqWJFqTwk6",
    image: "/assets/centres/sector-72.jpg",
    imageAlt: "Kids martial arts class at Legacy Tiny Warriors / Club 72 Gym, Sector 72, Mohali",
    schedulePending: true,
    detailsPending: true,
    description: [
      "EMA self-defence, taekwondo, and martial arts classes near Chandigarh at Legacy Tiny Warriors Playway & Activity Club, Sector 72, Mohali (Club 72 Gym).",
      "Current activity details and timings will be shared after confirmation.",
    ],
  },
];

export const centreNameById: Record<CentreId, string> = {
  strawberry: "Strawberry Field High School, Sector 26, Chandigarh",
  "sector-86": "Legacy Martial Arts World, Sector 86, Mohali",
  "sector-72": "Legacy Tiny Warriors Playway & Activity Club, Sector 72, Mohali (Club 72 Gym)",
};

export function isCentreId(value: string | null | undefined): value is CentreId {
  return value === "strawberry" || value === "sector-86" || value === "sector-72";
}
