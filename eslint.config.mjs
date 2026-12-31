import turoConfig from "@open-turo/eslint-config-typescript";
import { defineConfig } from "eslint/config";

// eslint-disable-next-line import/no-default-export
export default defineConfig([
  turoConfig({
    allowModules: [
      "@open-turo/eslint-config-typescript",
      "eslint",
      "nock",
      "vitest",
    ],
    ignores: ["lib"],
    testFramework: "vitest",
  }),
  // Formatting moves to oxfmt (RFC-502).
  { rules: { "prettier/prettier": "off" } },
]);
