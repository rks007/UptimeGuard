import {PrismaClient} from "./generated/prisma/client"


const prismaClient = new PrismaClient({} as any);

export default prismaClient;