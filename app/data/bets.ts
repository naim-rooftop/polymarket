export type Bet = {
  id: string;
  question: string;
  category: string;
  /** Implied probability of YES, 0-100. Drives displayed odds. */
  yesPercent: number;
  /** Play-token volume traded, for flavor. */
  volume: number;
  closesLabel: string;
  emoji: string;
  /** Optional override for the Yes/No button labels. */
  yesLabel?: string;
  noLabel?: string;
};

// Static "database" of office prediction markets.
export const BETS: Bet[] = [
  {
    id: "ram-today",
    question: "Is Ram coming in tomorrow?",
    category: "Office",
    yesPercent: 55,
    volume: 1200,
    closesLabel: "Closes 6pm",
    emoji: "👀",
  },
  {
    id: "food-before-12",
    question: "Is the food coming before or after 12 tomorrow?",
    category: "Lunch",
    yesPercent: 40,
    volume: 980,
    closesLabel: "Closes 6pm",
    emoji: "🍱",
    yesLabel: "Before 12",
    noLabel: "After 12",
  },
  {
    id: "tim-summon",
    question: "Will Tim get a summon ticket today?",
    category: "Office",
    yesPercent: 35,
    volume: 760,
    closesLabel: "Closes 6pm",
    emoji: "🅿️",
  },
  {
    id: "ram-chair",
    question: "Will Ram pull anyone's chair?",
    category: "Office",
    yesPercent: 50,
    volume: 640,
    closesLabel: "Closes 6pm",
    emoji: "🪑",
  },
  {
    id: "deon-grab",
    question: "Will Deon pay more than RM10 for Grab tomorrow?",
    category: "Office",
    yesPercent: 45,
    volume: 580,
    closesLabel: "Closes 6pm",
    emoji: "🚗",
  },
];

export function getBet(id: string): Bet | undefined {
  return BETS.find((b) => b.id === id);
}
