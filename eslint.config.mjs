import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Committed codegen output — it carries its own blanket eslint-disable.
    "convex/_generated/**",
    // Vendored three.js Draco decoder (copied from node_modules at three 0.185.1).
    // Third-party minified code, never edited here.
    "public/draco/**",
  ]),
  {
    rules: {
      // `_name` is this repo's "deliberately unused" marker: rest-destructuring
      // a field away, and unused callback params kept for signature clarity.
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },
]);

export default eslintConfig;
