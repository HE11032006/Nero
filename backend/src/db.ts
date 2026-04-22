import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default prisma;

// For backward compatibility during migration, we can keep the arrays but they won't be used
export const users: any[] = [];
export const projects: any[] = [];
