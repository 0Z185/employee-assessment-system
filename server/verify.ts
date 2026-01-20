
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    const familyName = 'Project & Delivery Management';
    const family = await prisma.jobFamily.findUnique({
        where: { name: familyName },
        include: {
            roles: {
                include: {
                    roleLevels: {
                        orderBy: { levelOrder: 'asc' }
                    }
                }
            }
        }
    });

    if (!family) {
        console.error(`JobFamily ${familyName} not found!`);
        return;
    }

    console.log(`JobFamily: ${family.name}`);
    console.log('-------------------------');

    family.roles.forEach(role => {
        console.log(`Role: ${role.name}`);
        console.log(`Description/Scope: ${role.description?.substring(0, 100)}...`);
        console.log(`Levels: ${role.roleLevels.map(l => `${l.levelName} (${l.levelOrder})`).join(', ')}`);
        console.log('---');
    });

    const totalRoles = await prisma.role.count();
    const totalLevels = await prisma.roleLevel.count();
    console.log(`Total Roles in DB: ${totalRoles}`);
    console.log(`Total Levels in DB: ${totalLevels}`);
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
