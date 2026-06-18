import { useCallback, useEffect, useState } from "react";
import { getUser } from "./auth";

export const STARTING_BALANCE = 100;

export type Side = "yes" | "no";

export type PlacedBet = {
  id: string;
  betId: string;
  side: Side;
  stake: number;
  oddsAtPlacement: number; // yesPercent at time of placing
  placedAt: number;
};

export type UserState = {
  balance: number;
  bets: PlacedBet[];
};

const EMPTY: UserState = { balance: STARTING_BALANCE, bets: [] };

function keyFor(email: string) {
  return `rb:state:${email}`;
}

function read(email: string): UserState {
  try {
    const raw = localStorage.getItem(keyFor(email));
    if (!raw) return { ...EMPTY };
    const parsed = JSON.parse(raw) as UserState;
    return { balance: parsed.balance ?? STARTING_BALANCE, bets: parsed.bets ?? [] };
  } catch {
    return { ...EMPTY };
  }
}

function write(email: string, state: UserState) {
  localStorage.setItem(keyFor(email), JSON.stringify(state));
}

let counter = 0;
function uid() {
  counter += 1;
  return `${counter}-${performance.now().toString(36)}`;
}

export function useStore() {
  const user = getUser();
  const email = user?.email ?? null;
  // SPA mode (no SSR) → window is available; read synchronously so the
  // initial render already reflects persisted balance/bets.
  const [state, setState] = useState<UserState>(() =>
    email ? read(email) : EMPTY
  );

  useEffect(() => {
    if (email) setState(read(email));
  }, [email]);

  const placeBet = useCallback(
    (betId: string, side: Side, stake: number, oddsAtPlacement: number) => {
      if (!email) return { error: "Not signed in." };
      const current = read(email);
      if (current.bets.some((b) => b.betId === betId)) {
        return { error: "You already have a position on this market." };
      }
      if (stake <= 0 || stake > current.balance) {
        return { error: "Not enough tokens." };
      }
      const bet: PlacedBet = {
        id: uid(),
        betId,
        side,
        stake,
        oddsAtPlacement,
        placedAt: Date.now(),
      };
      const next: UserState = {
        balance: current.balance - stake,
        bets: [bet, ...current.bets],
      };
      write(email, next);
      setState(next);
      return { ok: true as const };
    },
    [email]
  );

  const hasBet = useCallback(
    (betId: string) => state.bets.some((b) => b.betId === betId),
    [state.bets]
  );

  return {
    email,
    balance: state.balance,
    bets: state.bets,
    staked: state.bets.reduce((sum, b) => sum + b.stake, 0),
    placeBet,
    hasBet,
  };
}
