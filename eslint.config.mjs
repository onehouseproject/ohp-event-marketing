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
    // Skill packages are agent tooling, not site code.
    ".agents/**",
    // Agent worktrees (each with its own build output) and scratch files are outside git.
    ".claude/**",
    "tmp/**",
  ]),
]);

export default eslintConfig;
