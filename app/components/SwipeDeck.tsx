import { useState } from "react";
import { Link } from "react-router";
import type { Bet } from "~/data/bets";
import type { Side } from "~/lib/store";
import { BetCard } from "./BetCard";

type Props = {
  deck: Bet[];
  balance: number;
  onPlace: (bet: Bet, side: Side, stake: number) => void;
};

export function SwipeDeck({ deck, balance, onPlace }: Props) {
  const [index, setIndex] = useState(0);

  const remaining = deck.slice(index);
  const visible = remaining.slice(0, 3);

  function place(bet: Bet, side: Side, stake: number) {
    onPlace(bet, side, stake);
    // let the card flick animation play before swapping in the next
    setTimeout(() => setIndex((i) => i + 1), 180);
  }

  if (remaining.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
        <div className="text-6xl">🎉</div>
        <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-gray-900">
          You've seen every market
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Check your positions and see how you're doing.
        </p>
        <Link
          to="/my-bets"
          className="mt-6 bg-gray-900 px-6 py-4 font-bold text-white transition hover:bg-gray-800"
        >
          View My Bets
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="relative mx-auto w-full max-w-md flex-1 px-1">
        {/* render back-to-front so top card sits on top */}
        {visible
          .map((bet, i) => (
            <BetCard
              key={bet.id}
              bet={bet}
              balance={balance}
              depth={i}
              active={i === 0}
              onPlace={(side, stake) => place(bet, side, stake)}
            />
          ))
          .reverse()}
      </div>

      <p className="pb-2 pt-1 text-center text-xs uppercase tracking-widest text-gray-400">
        Swipe right · Yes — left · No — {remaining.length} left
      </p>
    </div>
  );
}
