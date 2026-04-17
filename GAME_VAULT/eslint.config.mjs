import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],

    languageOptions: {
      globals: globals.browser,
      ecmaVersion: "latest",
      sourceType: "module",
    },

    rules: {
      // variables
      "no-unused-vars": "warn",
      "no-undef": "error",

      // best practices
      eqeqeq: "error",
      "no-var": "error",
      "prefer-const": "warn",

      // code style
      semi: ["error", "always"],
      quotes: ["error", "double"],
      indent: ["error", 2],
      "comma-dangle": ["error", "always-multiline"],

      // errors
      "no-console": "off",
      "no-debugger": "warn",

      // spacing
      "object-curly-spacing": ["error", "always"],
      "array-bracket-spacing": ["error", "never"],

      // cleaner code
      "arrow-spacing": "error",
      "no-trailing-spaces": "error",
      "eol-last": ["error", "always"],
    },
  },
]);
