import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: { ink: '#101d2b', paper: '#f5f3ee', copper: '#bd8d63' }, fontFamily: { sans: ['Arial', 'sans-serif'] } } },
  plugins: []
};
export default config;
