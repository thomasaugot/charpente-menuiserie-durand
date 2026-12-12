// Tailwind v4 runs through its PostCSS plugin. Vendor prefixes are handled by Tailwind itself,
// so there is no autoprefixer.
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
}

export default config
