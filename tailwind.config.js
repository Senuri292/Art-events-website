


module.exports = {
  content: [
    "./src/**/*.{ts,tsx}", // ✅ Scans only inside src/
  ],
  darkMode: "class",        // ✅ Enables dark mode via "dark" class
  theme: {
    extend: {
      animation: {
        aurora: "aurora 60s linear infinite", // ✅ Custom animation name
      },
      keyframes: {
        aurora: {
          from: {
            backgroundPosition: "50% 50%, 50% 50%",
          },
          to: {
            backgroundPosition: "350% 50%, 350% 50%",
          },
        },
      },
    },
  },
  plugins: [addVariablesForColors], // ✅ Custom plugin you defined
};

// Plugin to expose Tailwind colors as CSS variables
function addVariablesForColors({ addBase, theme }) {
  const allColors = flattenColorPalette(theme("colors"));
  const newVars = Object.fromEntries(
    Object.entries(allColors).map(([key, val]) => [`--${key}`, val])
  );

  addBase({ ":root": newVars });
}





const { default: flattenColorPalette } = require("tailwindcss/lib/util/flattenColorPalette");

function addVariablesForColors({ addBase, theme }) {
  const colors = flattenColorPalette(theme("colors"));
  const variables = Object.fromEntries(
    Object.entries(colors).map(([key, val]) => [`--${key}`, val])
  );
  addBase({ ":root": variables });
}

module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: { extend: {} },
  plugins: [addVariablesForColors],
};

// glowing border cards
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
  safelist: [
    "rounded-t-[100%]", // <- enable this utility in purge
  ],
};