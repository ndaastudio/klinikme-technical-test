const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

class ScheduleModel {
  async getSchedules() {
    const schedules = await prisma.schedule.findMany();
    return schedules;
  }

  async createSchedule(data) {
    const schedule = await prisma.schedule.create({
      data,
    });
    return schedule;
  }
}

module.exports = ScheduleModel;
