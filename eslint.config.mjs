import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Site içi bağlantılar okuyucunun dilinde kalsın.
    files: ["src/**"],
    ignores: ["src/i18n/Link.tsx"],
    rules: {
      "no-restricted-imports": ["error", { name: "next/link", message: "Bunun yerine @/i18n/Link kullanın." }],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
