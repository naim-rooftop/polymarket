import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("login", "routes/login.tsx"),
  route("my-bets", "routes/my-bets.tsx"),
] satisfies RouteConfig;
