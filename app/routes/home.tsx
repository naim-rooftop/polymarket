import { useState } from "react";
import { redirect, useNavigate } from "react-router";
import { BottomNav } from "~/components/BottomNav";
import { SwipeDeck } from "~/components/SwipeDeck";
import { TokenBadge } from "~/components/TokenBadge";
import { BETS } from "~/data/bets";
import { getUser, logout } from "~/lib/auth";
import { useStore } from "~/lib/store";

export async function clientLoader() {
  if (!getUser()) throw redirect("/login");
  return null;
}

export default function Home() {
  const navigate = useNavigate();
  const { balance, placeBet, hasBet } = useStore();

  // Freeze the deck at mount to markets with no existing position.
  // SwipeDeck owns progress via its own index; re-filtering live would
  // double-advance (filter + index++) and skip a card per bet.
  const [deck] = useState(() => BETS.filter((b) => !hasBet(b.id)));

  function signOut() {
    logout();
    navigate("/login");
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col pb-20">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200/60 bg-white/70 px-4 py-3 backdrop-blur-md">
        <button onClick={signOut} className="flex items-center gap-2">
          <span className="text-2xl">🎯</span>
          <span className="text-lg font-extrabold tracking-tight text-gray-900">
            Rooftop Bets
          </span>
        </button>
        <TokenBadge balance={balance} />
      </header>

      <SwipeDeck
        deck={deck}
        balance={balance}
        onPlace={(bet, side, stake) =>
          placeBet(bet.id, side, stake, bet.yesPercent)
        }
      />

      <BottomNav />
    </div>
  );
}
