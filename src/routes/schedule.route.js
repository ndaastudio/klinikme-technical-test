const express = require("express");
const ScheduleRouter = express.Router();
const ScheduleController = require("../controllers/schedule.controller");

ScheduleRouter.get("/schedules", ScheduleController.getAll);
ScheduleRouter.post("/schedules", ScheduleController.create);

module.exports = ScheduleRouter;
