const { defineConfig } = require("cypress");
const { allureCypress } = require("allure-cypress/reporter");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:5400",
    specPattern: "cypress/tests/**/*.{cy,spec,test,api,e2e}.{js,jsx,ts,tsx}",

    setupNodeEvents(on, config) {
      allureCypress(on, config);
      return config;
    },
  },
});