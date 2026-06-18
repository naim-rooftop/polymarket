export function TokenBadge({ balance }: { balance: number }) {
  return (
    <div className="flex items-center gap-1.5 border border-amber-400 bg-white px-3 py-1.5 text-sm font-bold tabular-nums text-gray-900">
      <span className="text-base leading-none">🪙</span>
      <span className="tabular-nums">{balance}</span>
    </div>
  );
}
