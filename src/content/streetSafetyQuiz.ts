export type QuizOption = {
  id: "a" | "b" | "c" | "d";
  label: string;
};

export type QuizQuestion = {
  id: number;
  prompt: string;
  options: QuizOption[];
  answer: QuizOption["id"];
};

export const streetSafetyQuiz = {
  title: "Street Safety Awareness Program for Girls and Women",
  intro:
    "Ten practical questions to help you think through everyday street safety choices. Take the quiz, check your answers, and tell us if you’d like a workshop for yourself, your college, or your workplace.",
  questions: [
    {
      id: 1,
      prompt: "If you're walking alone at night, what is the best way to stay alert and safe?",
      options: [
        { id: "a", label: "Listen to music with headphones on" },
        { id: "b", label: "Stay off your phone and be aware of your surroundings" },
        { id: "c", label: "Walk close to the road" },
        { id: "d", label: "Text your friends while walking" },
      ],
      answer: "b",
    },
    {
      id: 2,
      prompt: "What should you do if you feel like someone is following you?",
      options: [
        { id: "a", label: "Confront them directly" },
        { id: "b", label: "Speed up and take a shortcut through an alley" },
        { id: "c", label: "Head to a busy, well-lit area or a nearby store" },
        { id: "d", label: "Ignore the feeling and continue walking normally" },
      ],
      answer: "c",
    },
    {
      id: 3,
      prompt: "Which of the following is the best way to protect your valuables while walking?",
      options: [
        { id: "a", label: "Carry them in your hands" },
        { id: "b", label: "Keep them in a visible, easy-to-reach bag" },
        { id: "c", label: "Store them in a crossbody bag or keep them out of sight" },
        { id: "d", label: "Keep them in your back pocket" },
      ],
      answer: "c",
    },
    {
      id: 4,
      prompt: "If a stranger approaches you asking for directions while you're on the street, what should you do?",
      options: [
        { id: "a", label: "Stop and give them detailed directions" },
        { id: "b", label: "Keep a safe distance and offer short, simple directions" },
        { id: "c", label: "Get closer to help them with their request" },
        { id: "d", label: "Ignore them completely" },
      ],
      answer: "b",
    },
    {
      id: 5,
      prompt: "When using a rideshare service (like Uber or Ola), what should you always do before getting into the car?",
      options: [
        { id: "a", label: "Just get in the car that looks like the one you ordered" },
        { id: "b", label: "Check the license plate and confirm the driver's name and photo" },
        { id: "c", label: "Ask the driver to confirm your name" },
        { id: "d", label: "Both b and c" },
      ],
      answer: "d",
    },
    {
      id: 6,
      prompt: "If someone tries to grab you in a public place, what is your first reaction?",
      options: [
        { id: "a", label: "Shout for help loudly and try to draw attention" },
        { id: "b", label: "Stay quiet and hope they go away" },
        { id: "c", label: "Run away without making noise" },
        { id: "d", label: "Let them take control and wait for an opportunity" },
      ],
      answer: "a",
    },
    {
      id: 7,
      prompt: "What’s the safest way to use an ATM at night?",
      options: [
        { id: "a", label: "Use an isolated ATM where no one is around" },
        { id: "b", label: "Always use ATMs located in well-lit, populated areas" },
        { id: "c", label: "Have your cash ready in your hand before leaving the ATM" },
        { id: "d", label: "Go to the ATM with a friend or call someone while using it" },
      ],
      answer: "b",
    },
    {
      id: 8,
      prompt: "If you're getting off public transportation late at night, what should you do?",
      options: [
        { id: "a", label: "Take a shortcut through a quiet alley" },
        { id: "b", label: "Walk through crowded areas and well-lit streets" },
        { id: "c", label: "Stay at the bus stop or train station for a while" },
        { id: "d", label: "Walk slowly to avoid attention" },
      ],
      answer: "b",
    },
    {
      id: 9,
      prompt: "Which of these is a good strategy for defending yourself if you are attacked?",
      options: [
        { id: "a", label: "Try to negotiate with the attacker" },
        {
          id: "b",
          label: "Use self-defense techniques to target weak spots like the eyes, nose, or knees",
        },
        { id: "c", label: "Do nothing and hope the attacker leaves" },
        { id: "d", label: "Give the attacker what they want" },
      ],
      answer: "b",
    },
    {
      id: 10,
      prompt: "What’s a good practice if you’re going out alone at night?",
      options: [
        { id: "a", label: "Tell a friend or family member where you’re going and when you’ll be back" },
        { id: "b", label: "Keep your location private so no one knows" },
        { id: "c", label: "Never tell anyone your plans" },
        { id: "d", label: "Don’t bring your phone with you" },
      ],
      answer: "a",
    },
  ] satisfies QuizQuestion[],
} as const;

export function scoreStreetSafetyQuiz(answers: Record<number, QuizOption["id"]>) {
  let correct = 0;
  for (const question of streetSafetyQuiz.questions) {
    if (answers[question.id] === question.answer) correct += 1;
  }
  return {
    correct,
    total: streetSafetyQuiz.questions.length,
  };
}
