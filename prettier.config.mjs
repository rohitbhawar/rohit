import config from "@rohit/prettier-config";

/**
 * @type {import("prettier").Options}
 */
export default {
 ...config,
 plugins: ["prettier-plugin-tailwindcss"],
};
