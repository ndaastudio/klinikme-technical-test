const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

class BookedModel {
  async createBookedSchedule(data) {
    const schedule = await prisma.schedule.findUnique({
      where: {
        id: data.scheduleId,
      },
    });

    if (!schedule) {
      throw new Error("Jadwal tidak tersedia");
    }

    const bookedSchedule = await prisma.booked.create({
      data,
    });
    return bookedSchedule;
  }
}

module.exports = BookedModel;
