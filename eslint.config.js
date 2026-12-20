import { defineConfig } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";
import eslintPluginAstro from "eslint-plugin-astro";
import eslintPluginTailwindcss from "eslint-plugin-tailwindcss";

export default defineConfig(
  {
    // Former .eslintignore contents, moved in-config (ESLint 10 dropped file-based ignores).
    ignores: [
      "dist",
      ".astro",
      ".output",
      "coverage",
      "node_modules",
      "*.config.js",
      "*.config.mjs",
      "*.config.ts",
      ".vscode",
      ".idea",
    ],
  },
  ...tseslint.configs.recommended,
  ...eslintPluginAstro.configs.recommended,
  // Stricter accessibility checks on .astro templates.
  ...eslintPluginAstro.configs["flat/jsx-a11y-strict"],
  {
    // Utility-class ordering / conflict detection. The plugin's own `files`
    // list does not cover .astro, so it is extended here.
    ...eslintPluginTailwindcss.configs.recommended,
    files: ["**/*.{js,jsx,ts,tsx,astro}"],
    settings: {
      tailwindcss: {
        // Tailwind v4 reads its theme from CSS, not a JS config file.
        cssConfigPath: "./src/styles/globals.css",
      },
    },
  },
  {
    files: ["**/*.{js,mjs,cjs,ts,tsx,astro}"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
  {
    files: ["**/*.{ts,tsx,astro}"],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
      "no-console": ["warn", { allow: ["warn", "error"] }],
    },
  },
  {
    files: ["**/*.test.ts"],
    rules: {
      "no-console": "off",
    },
  },
);
