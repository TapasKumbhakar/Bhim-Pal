/**
 * Run this script to generate a bcrypt hash for your admin password.
 *
 * Usage:
 *   node scripts/generate-hash.js yourpassword
 *
 * Then paste the output into .env.local as ADMIN_PASSWORD_HASH. Escaped dollar
 * signs prevent Next.js from expanding the bcrypt hash as env references.
 */
const bcrypt = require("bcryptjs");

const password = process.argv[2];

if (!password) {
  console.error("Usage: node scripts/generate-hash.js <yourpassword>");
  process.exit(1);
}

bcrypt.hash(password, 12).then((hash) => {
  console.log("\n✅ Password hash generated:\n");
  console.log(`ADMIN_PASSWORD_HASH='${hash.replace(/\$/g, "\\$")}'`);
  console.log("\nAdd the above line to your .env.local file.\n");
});
