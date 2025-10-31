const express = require("express");
const path = require("path");

const configViewEngine = (app) => {
  // Set folder views
  app.set("views", path.join(__dirname, "../views"));

  // Set view engine EJS
  app.set("view engine", "ejs");

  // Set folder public cho static files
  app.use(express.static(path.join(__dirname, "../../public")));
};

module.exports = configViewEngine;
