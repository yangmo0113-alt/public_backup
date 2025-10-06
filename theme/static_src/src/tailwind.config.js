

module.exports = {
    content: [
        '../templates/**/*.html',
        './static_src/**/*.{js,jsx,ts,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                primary: defaultTheme.colors.blue,
                secondary: defaultTheme.colors.gray,
            },
        },
    },
    plugins: [
        require('@tailwindcss/forms'),
        require('@tailwindcss/typography'),
    ],
};
