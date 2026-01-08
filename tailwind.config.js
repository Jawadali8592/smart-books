/** @type {import('tailwindcss').Config} */
const plugin = require('tailwindcss/plugin');
const rotateX = plugin(function ({ addUtilities }) {
    addUtilities({
        '.rotate-y-180': {
            transform: 'rotateY(180deg)',
        },
    });
});
module.exports = {
    content: [
        './App.tsx',
        './app/**/*.{js,ts,jsx,tsx}',
        './pages/**/*.{js,ts,jsx,tsx}',
        './components/**/*.{js,ts,jsx,tsx}',
        './src/**/*.{js,ts,jsx,tsx}',
        './books-utilities/**/*.{js,ts,jsx,tsx}',
        './console-utilities/**/*.{js,ts,jsx,tsx}',
        './assistly-utilities/**/*.{js,ts,jsx,tsx}',
        './people-utils/**/*.{js,ts,jsx,tsx}',
        './signutils/**/*.{js,ts,jsx,tsx}',
        './app/sign/**/*.{js,ts,jsx,tsx}',
        './sync-utils/**/*.{js,ts,jsx,tsx}',
        './app/sync/**/*.{js,ts,jsx,tsx}',
        './app/contacts/**/*.{js,ts,jsx,tsx}',
        './insightsutils/**/*.{js,ts,jsx,tsx}',
        './headerlayoututils/**/*.{js,ts,jsx,tsx}',
        './contacts-utils/**/*.{js,ts,jsx,tsx}',
        './settings-utils/**/*.{js,ts,jsx,tsx}',
    ],
    darkMode: 'class',
    theme: {
        container: {
            center: true,
        },
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#4361ee',
                    // DEFAULT: '#273B53',
                    light: '#eaf1ff',
                    'dark-light': 'rgba(67,97,238,.15)',
                },
                secondary: {
                    DEFAULT: '#805dca',
                    light: '#ebe4f7',
                    'dark-light': 'rgb(128 93 202 / 15%)',
                },
                success: {
                    DEFAULT: '#00ab55',
                    light: '#ddf5f0',
                    'dark-light': 'rgba(0,171,85,.15)',
                },
                danger: {
                    DEFAULT: '#e7515a',
                    light: '#fff5f5',
                    'dark-light': 'rgba(231,81,90,.15)',
                },
                warning: {
                    DEFAULT: '#e2a03f',
                    light: '#fff9ed',
                    'dark-light': 'rgba(226,160,63,.15)',
                },
                info: {
                    DEFAULT: '#2196f3',
                    light: '#e7f7ff',
                    'dark-light': 'rgba(33,150,243,.15)',
                },
                dark: {
                    DEFAULT: '#3b3f5c',
                    light: '#eaeaec',
                    'dark-light': 'rgba(59,63,92,.15)',
                },
                black: {
                    DEFAULT: '#0e1726',
                    light: '#e3e4eb',
                    'dark-light': 'rgba(14,23,38,.15)',
                },
                white: {
                    DEFAULT: '#ffffff',
                    light: '#e0e6ed',
                    dark: '#888ea8',
                },
                blue: '#2D2D63',
                yellow: '#E4B843',
                pink: '#EAEAFF',
                
                light_pink: '#EFF0F6',
                // gray: '#F8F7F9',
                h_dark: '#403A44',
                grey_light: '#F8F7F9',
                light_blue_bg: '#eaeaff40',
                light_grey: '#837E86',
                light_bg_grey: '#F1F1F1',
                light_black: '#252525',
                light_black_two: '#223B55',
                auth: '#174060',
            },
            fontFamily: {
                nunito: ['var(--font-nunito)'],
                helvatica: ['var(--font-helvatica)'],
                montserrat: ['var(--font-montserrat)'],
                poppins: ['var(--font-poppins)'],
                inter: ['var(--font-inter)'],
                joseph: ['var(--font-joseph)'],
            },
            spacing: {
                4.5: '18px',
            },
            backgroundImage: {
                gradient: 'linear-gradient(140deg, #20328E -5.97%, #96E0FF 110.39%)',
                dialgrad: ' linear-gradient(180deg, #2F84C6 -24.51%, #174060 100%)',
                weathergrad:'linear-gradient(97deg, #4361EE 0%, #263788 102.81%)',
            },
            boxShadow: {
                '3xl': '0 2px 2px rgb(224 230 237 / 46%), 1px 6px 7px rgb(224 230 237 / 46%)',
                dropdown: '0px 64px 96px 0px rgba(24, 25, 69, 0.05)',
                startbox: '0px 4px 55px 0px rgba(0, 0, 0, 0.11)',
                low: '0 0 0.3px 0.5px rgba(37, 37, 37, 0.25)',
                not: '0 0 0.3px 0.5px #FFF',
                company: '0px 64px 96px 0px rgba(24, 25, 69, 0.05)',
                customchat: '0px -4px 24px 0px rgba(0, 0, 0, 0.05)',
                peopledropdown: '0px 4px 50px 0px rgba(0, 0, 0, 0.05)',
                peopledropdown2: '0px -10px 75px 0px rgba(0, 0, 0, 0.11)',
                signshadow: '0px 1px 2px rgba(0, 0, 0, 0.10)',
                buttonshadow: '0px 10px 20px -10px #4361EE',
                peopleprofile: '0px 4px 50px 0px rgba(0, 0, 0, 0.05)',
                cardbox:'0px 1px 2px -1px rgba(0, 0, 0, 0.10), 0px 1px 3px 0px rgba(0, 0, 0, 0.10)'
            },

            screens: {
                1440: '1440px',
                xxs: '320px',
                xs: '400px',
            },

            typography: ({ theme }) => ({
                DEFAULT: {
                    css: {
                        '--tw-prose-invert-headings': theme('colors.white.dark'),
                        '--tw-prose-invert-links': theme('colors.white.dark'),
                        h1: { fontSize: '40px', marginBottom: '0.5rem', marginTop: 0 },
                        h2: { fontSize: '32px', marginBottom: '0.5rem', marginTop: 0 },
                        h3: { fontSize: '28px', marginBottom: '0.5rem', marginTop: 0 },
                        h4: { fontSize: '24px', marginBottom: '0.5rem', marginTop: 0 },
                        h5: { fontSize: '20px', marginBottom: '0.5rem', marginTop: 0 },
                        h6: { fontSize: '16px', marginBottom: '0.5rem', marginTop: 0 },
                        p: { marginBottom: '0.5rem' },
                        li: { margin: 0 },
                        img: { margin: 0 },
                    },
                },
            }),
        },
    },

    plugins: [
        require('@tailwindcss/forms')({
            strategy: 'class',
        }),
        require('@tailwindcss/typography'),
        rotateX,
    ],
};
