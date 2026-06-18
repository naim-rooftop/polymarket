import { NavLink } from "react-router";

const tabs = [
  { to: "/", label: "Markets", icon: "🎯", end: true },
  { to: "/my-bets", label: "My Bets", icon: "📊", end: false },
];

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 mx-auto flex max-w-md items-stretch border-t border-gray-200 bg-white/90 backdrop-blur-md pb-[env(safe-area-inset-bottom)]">
      {tabs.map((t) => (
        <NavLink
          key={t.to}
          to={t.to}
          end={t.end}
          className={({ isActive }) =>
            `flex flex-1 flex-col items-center gap-0.5 py-3 text-xs font-semibold uppercase tracking-widest transition-colors ${
              isActive ? "text-gray-900" : "text-gray-400"
            }`
          }
        >
          <span className="text-xl leading-none">{t.icon}</span>
          {t.label}
        </NavLink>
      ))}
    </nav>
  );
}
