import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  // exemplo: apaga o vínculo do par (1,1). Ajuste conforme necessário.
  const deleted = await prisma.coursesModules.deleteMany({
    where: { courseId: 1, moduleId: 1 },
  });
  console.log("deleted links:", deleted);
}

main().finally(() => prisma.$disconnect());
