export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { brand: '#033c8d', deep: '#022a66', sun: '#ffde1e', denim: '#3f6fae', paper: '#fff9d6', ink: '#0a1f44' },
    fontFamily: { display: ['"Bagel Fat One"', 'Nunito', 'sans-serif'], sans: ['Nunito', 'system-ui', 'sans-serif'] },
    keyframes: {
      bob: { '0%,100%': { transform: 'translateY(0) rotate(-3deg)' }, '50%': { transform: 'translateY(-14px) rotate(3deg)' } },
      pop: { '50%': { transform: 'scale(1.35)' } },
      run: { to: { transform: 'translateX(-50%)' } },
      rise: { from: { opacity: '0', transform: 'translateY(140%)' } },
    },
    animation: { bob: 'bob 1.8s ease-in-out infinite', pop: 'pop .3s ease-out', run: 'run 40s linear infinite', rise: 'rise .35s ease-out' },
  } },
};
