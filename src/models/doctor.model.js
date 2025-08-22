const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

class DoctorModel {
  async getDoctors() {
    const doctors = await prisma.doctor.findMany();
    return doctors;
  }

  async getDoctorsBySpecialty(specialty) {
    const validSpecialties = ["Gigi", "Kecantikan", "Umum"];

    if (!validSpecialties.includes(specialty)) {
      throw new Error("Spesialisasi tidak valid");
    }

    const doctors = await prisma.doctor.findMany({
      where: {
        specialty: specialty,
      },
    });
    return doctors;
  }

  async createDoctor(data) {
    const isExist = await prisma.doctor.findUnique({
      where: {
        name: data.name,
      },
    });

    if (isExist) {
      throw new Error("Dokter sudah terdaftar");
    }

    const result = await prisma.doctor.create({
      data,
    });
    return result;
  }
}

module.exports = DoctorModel;
