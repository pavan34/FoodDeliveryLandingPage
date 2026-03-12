import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: "#FFF0EB" },
          100: { value: "#FFD6C7" },
          200: { value: "#FFB39E" },
          300: { value: "#FF8F74" },
          400: { value: "#FA4A0C" },
          500: { value: "#FA4A0C" },
          600: { value: "#D93D08" },
          700: { value: "#B83206" },
          800: { value: "#972804" },
          900: { value: "#761F03" },
        },
      },
      fonts: {
        heading: {
          value: `"SF Pro Text", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif`,
        },
        body: {
          value: `"SF Pro Text", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif`,
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
