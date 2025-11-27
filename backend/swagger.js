// swagger.js
const swaggerJsDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Wedeazzy API",
      version: "1.0.0",
      description: "API documentation for Wedeazzy backend",
    },
    servers: [
      {
        url: "http://localhost:5000", // change to your backend URL
      },
      {
        url: "https://app.wedeazzy.com", // url for deployed
      },
    ],
  },
  apis: [
    "./service/*.js",  // Path to service routes
    "./utils/SendEmail.js",    // Path to utils routes
    "./constant/EmailConstant.js" // Path to constants routes
  ],
};

const swaggerSpec = swaggerJsDoc(options);

module.exports = { swaggerUi, swaggerSpec };
