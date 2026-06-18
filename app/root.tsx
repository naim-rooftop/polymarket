import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import type { LinksFunction } from "react-router";
import "./app.css";

export const links: LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

// Subtle circuit-board grid + dot pattern (from solar-quote).
const BG_PATTERN: React.CSSProperties = {
  backgroundColor: "oklch(98.5% 0.002 247.839)",
  backgroundImage: `
    repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(75,85,99,0.06) 19px, rgba(75,85,99,0.06) 20px),
    repeating-linear-gradient(90deg, transparent, transparent 19px, rgba(75,85,99,0.06) 19px, rgba(75,85,99,0.06) 20px),
    radial-gradient(circle at 20px 20px, rgba(55,65,81,0.10) 2px, transparent 2px),
    radial-gradient(circle at 40px 40px, rgba(55,65,81,0.10) 2px, transparent 2px)
  `,
  backgroundSize: "40px 40px, 40px 40px, 40px 40px, 40px 40px",
};

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover"
        />
        <meta name="theme-color" content="#fafaf9" />
        <title>Rooftop Bets</title>
        <Meta />
        <Links />
      </head>
      <body style={BG_PATTERN}>
        <div className="min-h-dvh bg-white/30 backdrop-blur-[1px]">{children}</div>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}
