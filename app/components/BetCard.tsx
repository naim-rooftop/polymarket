import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useState } from "react";
import type { Bet } from "~/data/bets";
import type { Side } from "~/lib/store";

const SWIPE_THRESHOLD = 100;
const QUICK = [5, 10, 25, 50];

type Props = {
  bet: Bet;
  balance: number;
  /** Top card is interactive; cards behind are static & scaled down. */
  active: boolean;
  /** Stacking offset index (0 = top). */
  depth: number;
  /** Place a bet with the amount currently entered on the card. */
  onPlace: (side: Side, stake: number) => void;
};

export function BetCard({ bet, balance, active, depth, onPlace }: Props) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 0, 200], [-12, 0, 12]);
  const yesOpacity = useTransform(x, [20, 120], [0, 1]);
  const noOpacity = useTransform(x, [-120, -20], [1, 0]);
  const tint = useTransform(
    x,
    [-150, 0, 150],
    ["rgba(220,38,38,0.10)", "rgba(255,255,255,0)", "rgba(22,163,74,0.10)"]
  );

  const [stake, setStake] = useState(() => Math.min(10, Math.max(1, balance)));

  useEffect(() => {
    if (active) x.set(0);
  }, [active, bet.id, x]);

  const yesLabel = bet.yesLabel ?? "Yes";
  const noLabel = bet.noLabel ?? "No";
  const tooMuch = stake > balance;
  const valid = stake > 0 && !tooMuch;

  function clamp(n: number) {
    return Math.max(1, Math.min(n, Math.max(1, balance)));
  }

  function place(side: Side) {
    if (!valid) return;
    animate(x, side === "yes" ? 420 : -420, { duration: 0.28 });
    onPlace(side, stake);
  }

  function handleDragEnd(_: unknown, info: { offset: { x: number } }) {
    const dx = info.offset.x;
    if (dx > SWIPE_THRESHOLD && valid) {
      place("yes");
    } else if (dx < -SWIPE_THRESHOLD && valid) {
      place("no");
    } else {
      animate(x, 0, { type: "spring", stiffness: 400, damping: 30 });
    }
  }

  const payout = (side: Side) => {
    const odds = side === "yes" ? bet.yesPercent : 100 - bet.yesPercent;
    return odds > 0 ? Math.round((stake / odds) * 100) : 0;
  };

  return (
    <motion.div
      className="absolute inset-0"
      style={{
        x: active ? x : 0,
        rotate: active ? rotate : 0,
        zIndex: 10 - depth,
        scale: 1 - depth * 0.04,
        y: depth * 12,
      }}
      drag={active ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragEnd={active ? handleDragEnd : undefined}
    >
      <div className="relative flex h-full flex-col overflow-hidden border border-white/60 bg-white/80 p-6 shadow-xl backdrop-blur-md">
        {/* drag tint overlay — card itself stays opaque white */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-0"
          style={{ backgroundColor: active ? tint : "rgba(255,255,255,0)" }}
        />

        {/* swipe stamps */}
        <motion.div
          style={{ opacity: active ? yesOpacity : 0 }}
          className="pointer-events-none absolute right-5 top-5 z-10 rotate-12 border-4 border-yes px-3 py-1 text-2xl font-extrabold tracking-tight text-yes"
        >
          {yesLabel.toUpperCase()}
        </motion.div>
        <motion.div
          style={{ opacity: active ? noOpacity : 0 }}
          className="pointer-events-none absolute left-5 top-5 z-10 -rotate-12 border-4 border-no px-3 py-1 text-2xl font-extrabold tracking-tight text-no"
        >
          {noLabel.toUpperCase()}
        </motion.div>

        <div className="relative z-[1] flex flex-1 flex-col">
          <div className="flex items-center justify-between">
            <span className="bg-gray-100 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gray-500">
              {bet.category}
            </span>
            <span className="text-3xl">{bet.emoji}</span>
          </div>

          <div className="flex flex-1 items-center">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900">
              {bet.question}
            </h2>
          </div>

          {/* odds bar */}
          <div className="mb-4">
            <div className="mb-1.5 flex justify-between text-sm font-bold">
              <span className="text-yes">
                {yesLabel} {bet.yesPercent}%
              </span>
              <span className="text-no">
                {noLabel} {100 - bet.yesPercent}%
              </span>
            </div>
            <div className="flex h-2 overflow-hidden bg-no-soft">
              <div className="bg-yes" style={{ width: `${bet.yesPercent}%` }} />
            </div>
            <div className="mt-2 flex justify-between text-xs text-gray-400">
              <span className="tabular-nums">🪙 {bet.volume.toLocaleString()} vol</span>
              <span>{bet.closesLabel}</span>
            </div>
          </div>

          {/* stake stepper */}
          <div className="mb-3">
            <div className="flex items-center justify-between border border-gray-200 bg-gray-50 p-2">
              <button
                onClick={() => setStake((s) => clamp(s - 5))}
                className="h-11 w-11 bg-white text-2xl font-bold text-gray-600 shadow-sm transition-transform active:scale-95"
                aria-label="decrease"
              >
                −
              </button>
              <div className="text-center">
                <div className="text-2xl font-extrabold tabular-nums tracking-tight text-gray-900">
                  🪙 {stake}
                </div>
                <div className="text-[11px] uppercase tracking-widest text-gray-400">
                  tokens to bet
                </div>
              </div>
              <button
                onClick={() => setStake((s) => clamp(s + 5))}
                className="h-11 w-11 bg-white text-2xl font-bold text-gray-600 shadow-sm transition-transform active:scale-95"
                aria-label="increase"
              >
                +
              </button>
            </div>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {QUICK.map((q) => (
                <button
                  key={q}
                  disabled={q > balance}
                  onClick={() => setStake(q)}
                  className={`py-2 text-sm font-bold tabular-nums transition-transform active:scale-95 disabled:opacity-40 ${
                    stake === q
                      ? "bg-brand text-white"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* place buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => place("no")}
              disabled={!valid}
              className="border border-no/30 bg-no-soft py-3.5 text-base font-bold text-no transition-transform active:scale-95 disabled:opacity-40"
            >
              {noLabel}
              <span className="block text-xs font-medium tabular-nums opacity-70">
                win 🪙 {payout("no")}
              </span>
            </button>
            <button
              onClick={() => place("yes")}
              disabled={!valid}
              className="border border-yes/30 bg-yes-soft py-3.5 text-base font-bold text-yes transition-transform active:scale-95 disabled:opacity-40"
            >
              {yesLabel}
              <span className="block text-xs font-medium tabular-nums opacity-70">
                win 🪙 {payout("yes")}
              </span>
            </button>
          </div>
          {tooMuch && (
            <p className="mt-2 text-center text-xs font-semibold text-no">
              Not enough tokens (balance 🪙 {balance})
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
