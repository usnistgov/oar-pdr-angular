/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{html,ts}",
        "../../oar-lps/libs/oarlps/src/**/*.{html,ts}",
    ],
    theme: {
        extend: {},
    },
    plugins: [require("@tailwindcss/container-queries")],
};

