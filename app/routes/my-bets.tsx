import { Link, redirect } from "react-router";
import { BottomNav } from "~/components/BottomNav";
import { TokenBadge } from "~/components/TokenBadge";
import { getBet } from "~/data/bets";
import { getUser } from "~/lib/auth";
import { useStore } from "~/lib/store";

export async function clientLoader() {
  if (!getUser()) throw redirect("/login");
  return null;
}

export default function MyBets() {
  const { balance, bets, staked } = useStore();

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col pb-24">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200/60 bg-white/70 px-4 py-3 backdrop-blur-md">
        <h1 className="text-lg font-extrabold tracking-tight text-gray-900">My Bets</h1>
        <TokenBadge balance={balance} />
      </header>

      {/* summary */}
      <div className="grid grid-cols-3 gap-3 px-4 pb-4">
        <Stat label="Balance" value={`🪙 ${balance}`} />
        <Stat label="Staked" value={`🪙 ${staked}`} />
        <Stat label="Positions" value={String(bets.length)} />
      </div>

      <div className="flex-1 space-y-3 px-4">
        {bets.length === 0 ? (
          <div className="mt-16 flex flex-col items-center text-center">
            <div className="text-5xl">🪙</div>
            <p className="mt-3 font-semibold text-gray-700">No positions yet</p>
            <p className="mt-1 text-sm text-gray-400">
              Swipe through the markets to place your first bet.
            </p>
            <Link
              to="/"
              className="mt-5 bg-gray-900 px-6 py-4 font-bold text-white transition hover:bg-gray-800"
            >
              Go to Markets
            </Link>
          </div>
        ) : (
          bets.map((p) => {
            const bet = getBet(p.betId);
            if (!bet) return null;
            const isYes = p.side === "yes";
            const odds = isYes ? p.oddsAtPlacement : 100 - p.oddsAtPlacement;
            const payout = odds > 0 ? Math.round((p.stake / odds) * 100) : 0;
            const sideLabel = isYes
              ? (bet.yesLabel ?? "Yes")
              : (bet.noLabel ?? "No");
            return (
              <div
                key={p.id}
                className="border border-gray-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{bet.emoji}</span>
                  <p className="flex-1 text-sm font-semibold text-gray-900">
                    {bet.question}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span
                    className={`px-2.5 py-1 text-xs font-extrabold uppercase tracking-widest ${
                      isYes ? "bg-yes-soft text-yes" : "bg-no-soft text-no"
                    }`}
                  >
                    {sideLabel} @ {odds}%
                  </span>
                  <div className="text-right text-xs text-gray-500">
                    <div className="tabular-nums">Staked 🪙 {p.stake}</div>
                    <div className="font-semibold tabular-nums text-gray-900">
                      To win 🪙 {payout}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <BottomNav />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-gray-200 bg-white p-3 text-center shadow-sm">
      <div className="text-base font-extrabold tabular-nums tracking-tight text-gray-900">
        {value}
      </div>
      <div className="text-[11px] font-medium uppercase tracking-widest text-gray-400">
        {label}
      </div>
    </div>
  );
}
