// Stops `npm run …` / `yarn …` from running project scripts. This repo uses pnpm only.
// npm, yarn and pnpm all set npm_config_user_agent to "<tool>/<version> …" when they run a script.
const agent = process.env.npm_config_user_agent ?? "";

if (!agent.startsWith("pnpm/")) {
  const used = agent.split("/")[0] || "an unknown tool";
  console.error(
    `\n  ✖ This project uses pnpm, but this script was started with ${used}.\n` +
      `    Use pnpm instead, e.g.  pnpm dev  |  pnpm build  |  pnpm start\n` +
      `    No pnpm yet? Run:  corepack enable   (or  npm i -g pnpm)\n`
  );
  process.exit(1);
}
