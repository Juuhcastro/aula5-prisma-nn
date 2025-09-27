import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const course = await prisma.course.create({
    data: { name: "Node.js Essentials" },
  });

  const module = await prisma.module.create({
    data: { name: "Prisma ORM" },
  });

  const link = await prisma.coursesModules.create({
    data: { courseId: course.id, moduleId: module.id },
  });

  console.log({ course, module, link });
}

main().finally(() => prisma.$disconnect());
