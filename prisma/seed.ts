import { prisma } from "@/lib/db/prisma";
import { destinationSeedCatalog } from "@/lib/data/destinations";

async function seed() {
  await prisma.recommendationLog.deleteMany();
  await prisma.destinationTradeoff.deleteMany();
  await prisma.destinationHighlight.deleteMany();
  await prisma.destination.deleteMany();

  for (const destination of destinationSeedCatalog) {
    const { highlights, tradeoffs, notes, ...rest } = destination;

    await prisma.destination.create({
      data: {
        ...rest,
        notes: notes ?? null,
        highlights: {
          create: highlights,
        },
        tradeoffs: {
          create: tradeoffs,
        },
      },
    });
  }
}

seed()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
