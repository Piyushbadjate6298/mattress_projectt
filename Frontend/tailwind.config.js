/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0F172A',
        gold: '#F59E0B',
        success: '#10B981',
        section: '#F8FAFC'
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif']
      },
      boxShadow: {
        luxury: '0 24px 70px rgba(15, 23, 42, 0.12)'
      }
    }
  },
  plugins: []
};
