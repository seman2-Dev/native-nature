import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
<<<<<<< HEAD
=======
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/app/design-system/**"],
    rules: {
      "no-restricted-imports": ["error", { patterns: [{ group: ["**/data/demo/**"], message: "Demo data is only for the design-system preview." }] }],
    },
  },
>>>>>>> 42bf7b9 (chore: initialize Next.js project tooling)
  globalIgnores([".next/**", "next-env.d.ts", "playwright-report/**", "test-results/**"]),
]);
