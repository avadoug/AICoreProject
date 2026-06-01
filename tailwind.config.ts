import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: { extend: { fontFamily: { display: ['var(--font-display)', 'ui-sans-serif'], body: ['var(--font-body)', 'ui-sans-serif'] }, boxShadow: { glow: '0 0 42px rgba(56,189,248,.22)' }, keyframes: { scan: {'0%':{transform:'translateY(-100%)'}, '100%':{transform:'translateY(100%)'}}, pulseGlow: {'0%,100%':{opacity:'.45', transform:'scaleY(.75)'}, '50%':{opacity:'1', transform:'scaleY(1.18)'}}, drift: {'0%':{transform:'translate3d(-2%,-1%,0) scale(1)'}, '100%':{transform:'translate3d(2%,1%,0) scale(1.05)'}} }, animation: { scan:'scan 7s linear infinite', pulseGlow:'pulseGlow 1.4s ease-in-out infinite', drift:'drift 18s ease-in-out infinite alternate' } } },
  plugins: []
};
export default config;
