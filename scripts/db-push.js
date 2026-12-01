const { spawnSync } = require("node:child_process");
const { loadEnvConfig } = require("@next/env");

// Next.js reads .env.local automatically, while the Prisma CLI does not.
loadEnvConfig(process.cwd());

const result = spawnSync(
  process.execPath,
  [require.resolve("prisma"), "db", "push"],
  { stdio: "inherit", env: process.env }
);

if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}

process.exit(result.status ?? 1);
