export const GAMES = [
  { slug: "reaction", name: "Reaction Test", about: "Хариу үйлдлийн хурд", color: "#c25b72", better: "low", unit: "мс" },
  { slug: "typing", name: "Typing Race", about: "Бичих хурд", color: "#a98066", better: "high", unit: "үг/мин" },
  { slug: "memory", name: "Memory Test", about: "Ой тогтоолт", color: "#d9828f", better: "high", unit: "түвшин" },
  { slug: "song", name: "Guess the Song", about: "Дуу таах", color: "#96687e", better: "high", unit: "оноо" },
  { slug: "aim", name: "Aim Trainer", about: "Оновчтой дарах", color: "#d99a7e", better: "low", unit: "мс" },
  { slug: "math", name: "Speed Math", about: "Түргэн бодолт", color: "#c08a8f", better: "high", unit: "оноо" },
] as const;

export type Slug = (typeof GAMES)[number]["slug"];
