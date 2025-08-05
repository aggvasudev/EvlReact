/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}",
  'node_modules/flowbite-react/lib/esm/**/*.js',
],
  
  theme: {
    extend: {
      backgroundImage: {
        'paymentgateway': "url('/src/assets/paymentgateway.png')",
      },
      animation: {
        'flip-y': 'flip-y 0.2s',
        'flip-x': 'flip-y 0.2s',
      },
      keyframes: {
        'flip-y': {
          // from: { transform: 'rotateY(0deg)' },
          to: { transform: 'rotateY(180deg)' },
        },
        'flip-x': {
          from: { transform: 'rotateY(180deg)' },
          // to: { transform: 'rotateY(0deg)' },
        },
      },
      colors: {
        'dark-green': '#4e6c50',
        'green-grey': '#A2A378',
        'brown': '#c1ae93',
        'beige': '#a7ab90',
        'white': '#ffffff',
        'dark-blue':'#1F32A0',
        'hov-orange':'#E25739',
        'bg-form-blue':'#ccd6e3'
      },
    },
  },
  plugins: [require('flowbite/plugin'),],
};


