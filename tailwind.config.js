// tailwind.config.js

module.exports = {
  content: ["./src/**/*.{html,js,jsx}"],
  theme: {
    extend: {
      container: {
        center: true,
        padding: '1.5rem',
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1200px',
        },
      },
      colors: {
        'my-pink': '#FB2E86',
        'my-purple': '#7E33E0',
        'my-gray': '#E7E6EF',
        'my-lightpink': '#F2F0FF',
        'my-subText': '#8A8FB9',
        'sectionTitle': '#1A0B5B',
        'productColor': '#F6F7FB',
        'textBlue': '#151875',
        'productHover': '#2F1AC4',
        'my-orange': '#FF9100',
        'surface': '#FAFAFC',
        'muted': '#6B7280',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05)',
        'card-hover': '0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      transitionDuration: {
        '250': '250ms',
      },
    },
  },
  plugins: [],
};
