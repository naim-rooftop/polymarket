import type { Config } from "@react-router/dev/config";

export default {
  // SPA mode — no SSR. localStorage, swipe gestures, and client state work cleanly.
  ssr: false,
} satisfies Config;
