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
    rules: {
      // Disable unused variables warnings
      "@typescript-eslint/no-unused-vars": "off",
      
      // Disable prefer-const warnings
      "prefer-const": "off",
      
      // Disable explicit any type warnings
      "@typescript-eslint/no-explicit-any": "off",
      
      // Disable unescaped entities warnings
      "react/no-unescaped-entities": "off",
      
      // Disable Next.js img element warnings
      "@next/next/no-img-element": "off",
      
      // Disable exhaustive deps warnings
      "react-hooks/exhaustive-deps": "off",
      
      // Disable HTML link warnings
      "@next/next/no-html-link-for-pages": "off",
      
      // Disable empty object type warnings
      "@typescript-eslint/no-empty-object-type": "off",
      
      // Disable React key warnings for static lists
      "react/jsx-key": "off",
    },
  },
];

export default eslintConfig;
