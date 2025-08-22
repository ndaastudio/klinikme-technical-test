const express = require("express");
const BookedRouter = express.Router();
const BookedController = require("../controllers/booked.controller");

BookedRouter.post("/booked", BookedController.create);

module.exports = BookedRouter;
