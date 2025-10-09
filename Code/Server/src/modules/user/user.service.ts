import { prisma } from "../../db/prisma";

interface UserData {
  userId: string;
  name?: string;
  email?: string;
  niche?: string;
  country?: string;
}

export async function saveOrUpdateUser(data: UserData) {
  const { userId, name, email, niche, country } = data;
  return prisma.user.upsert({
    where: { userId },
    update: { name, email, niche, country },
    create: { userId, name, email, niche, country },
  });
}
