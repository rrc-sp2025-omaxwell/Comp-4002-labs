import { PrismaClient, User } from "@prisma/client";

const prisma = new PrismaClient();

export const getOrCreateUser = async (userId: string): Promise<User> => {
    return await prisma.user.upsert({
        where: {
            id: userId
        },
        update: {},
        create: {
            id: userId
        }
    });
};
