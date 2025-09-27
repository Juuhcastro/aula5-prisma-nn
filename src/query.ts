import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const courses = await prisma.course.findMany({
    include: { modules: { include: { module: true } } },
  });

  const modules = await prisma.module.findMany({
    include: { courses: { include: { course: true } } },
  });

  console.dir({ courses, modules }, { depth: null });
}

main().finally(() => prisma.$disconnect());
