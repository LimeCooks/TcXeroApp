import officeAddins from "eslint-plugin-office-addins";
import tsParser from "@typescript-eslint/parser";

const files = ["src/**/*.{js,jsx,ts,tsx}"];

export default [
  ...officeAddins.configs.recommended.map((config) => ({
    ...config,
    files,
  })),
  {
    files,
    languageOptions: {
      parser: tsParser,
      ecmaVersion: "latest",
    },
  },
];
