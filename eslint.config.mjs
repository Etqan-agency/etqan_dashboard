import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    ignores: ["node_modules/**", ".next/**", "out/**", "build/**", "next-env.d.ts"],
  },
  {
    // Existing code still has ~75 `any` types (API payloads, mocks). Reported as warnings so CI
    // shows them, without blocking releases; tighten to "error" once they are typed.
    rules: { "@typescript-eslint/no-explicit-any": "warn" },
  },
];

export default eslintConfig;
