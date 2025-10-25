import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const cities = ["Valoria", "Ravenholm", "Eldora"];
  const types = ["Fuego", "Tierra", "Agua", "Aire"];

  for (const name of cities) {
    await prisma.city.upsert({ where: { name }, update: {}, create: { name } });
  }

  for (const name of types) {
    await prisma.type.upsert({ where: { name }, update: {}, create: { name } });
  }

  const hash = await bcrypt.hash("admin123", 10);
  await prisma.user.upsert({
    where: { email: "admin@cards.com" },
    update: {},
    create: { email: "admin@cards.com", password: hash, name: "Admin" },
  });

  console.log("Seed data inserted successfully ✅");
}

main().finally(async () => await prisma.$disconnect());
