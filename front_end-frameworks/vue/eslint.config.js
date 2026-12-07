import js from "@eslint/js";
import globals from "globals";
import pluginVue from "eslint-plugin-vue";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["dist/**"]),
  { files: ["**/*.{js,mjs,cjs,vue}"], plugins: { js }, extends: ["js/recommended"], languageOptions: { globals: globals.browser } },
  { files: ["**/*.{js,mjs,cjs,vue}"], extends: [pluginVue.configs["flat/essential"]] },
  {
    files: ["src/components/**/*.vue"],
    rules: {
      "vue/multi-word-component-names": ["error", { ignores: ["About", "Brand", "Button", "Contact", "Features", "Footer", "Header", "Hero", "Insights"] }],
    },
  },
]);
