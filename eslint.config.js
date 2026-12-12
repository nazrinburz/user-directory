import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: [".github/modernize/"] },
  js.configs.recommended, // common bug rules
  {
    languageOptions: { globals: globals.browser },
    rules: { "no-unused-vars": "warn" },
  },
];
