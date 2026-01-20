import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const jobFamilies = [
    {
        name: 'Project & Delivery Management',
        description: 'Focuses on planning, executing, and closing projects, ensuring delivery within scope, time, and budget.'
    },
    {
        name: 'Software Engineering',
        description: 'Responsible for designing, developing, testing, and maintaining software applications and systems.'
    },
    {
        name: 'Product Management',
        description: 'Oversees the product lifecycle, from ideation to launch, ensuring products meet market needs and business goals.'
    },
    {
        name: 'Research & Product Development',
        description: 'Conducts research and develops new products or improves existing ones through innovation.'
    },
    {
        name: 'Business Operations',
        description: 'Manages day-to-day business activities to ensure efficiency and effective utilization of resources.'
    },
    {
        name: 'Business Development & Partnerships',
        description: 'Identifies growth opportunities, builds strategic partnerships, and drives revenue generation.'
    },
    {
        name: 'Customer & CRM Operations',
        description: 'Manages customer relationships and support systems to enhance customer satisfaction and retention.'
    },
    {
        name: 'UI/UX & Product Design',
        description: 'Designs intuitive and aesthetically pleasing user interfaces and experiences for products.'
    },
    {
        name: 'Data & Analytics',
        description: 'Analyzes data to provide actionable insights and support decision-making processes.'
    },
    {
        name: 'Data Science',
        description: 'Uses advanced analytical techniques and algorithms to extract value and predictive insights from data.'
    },
    {
        name: 'Database & Platform Administration',
        description: 'Manages and maintains database systems and platforms to ensure availability, security, and performance.'
    },
    {
        name: 'Finance & Accounting',
        description: 'Handles financial planning, reporting, and accounting activities to ensure financial health and compliance.'
    },
    {
        name: 'Administration & Facilities',
        description: 'Oversees administrative support and facility management to ensure a safe and productive work environment.'
    },
    {
        name: 'Executive & Corporate Services',
        description: 'Provides high-level strategic direction and corporate support services for the organization.'
    },
    {
        name: 'Human Resources & People Operations',
        description: 'Manages recruitment, employee relations, benefits, and development to support the workforce.'
    },
];

const rolesData = [
    {
        jobFamilyName: 'Project & Delivery Management',
        roles: [
            {
                name: 'Project Support',
                description: 'Provides administrative and logistical foundation for project teams, ensuring adherence to delivery frameworks and documentation standards.',
                scope: 'Owns: Meeting administration, RAID log maintenance, project reporting templates, and documentation archiving. Supports: Project Managers in resource tracking and basic schedule monitoring.',
                levels: [
                    { levelName: 'L1', levelOrder: 1, description: 'Entry level support focusing on documentation and meeting coordination.' },
                    { levelName: 'L2', levelOrder: 2, description: 'Intermediate support managing RAID logs and reporting templates for multiple projects.' },
                    { levelName: 'L3', levelOrder: 3, description: 'Senior support overseeing documentation standards across the PMO.' },
                ],
            },
            {
                name: 'Associate Project Manager',
                description: 'Manages small projects or discrete workstreams within larger initiatives, ensuring delivery tracking and tactical execution.',
                scope: 'Owns: Workstream delivery, task-level scheduling, status reporting, and action tracking. Supports: Project Managers in risk mitigation and budget monitoring.',
                levels: [
                    { levelName: 'L1', levelOrder: 1, description: 'Junior level managing small workstreams under supervision.' },
                    { levelName: 'L2', levelOrder: 2, description: 'Mid level managing independent workstreams and basic project tasks.' },
                    { levelName: 'L3', levelOrder: 3, description: 'Experienced associate leading small end-to-end projects.' },
                ],
            },
            {
                name: 'Project Manager',
                description: 'Leads the end-to-end delivery of projects, balancing scope, cost, and schedule to meet business objectives.',
                scope: 'Owns: Project plan development, risk mitigation, stakeholder management. Supports: PMO in methodology refinement and strategic alignment.',
                levels: [
                    { levelName: 'L1', levelOrder: 1, description: 'Managing standard projects with moderate complexity.' },
                    { levelName: 'L2', levelOrder: 2, description: 'Leading high-impact projects with significant stakeholder interaction.' },
                    { levelName: 'L3', levelOrder: 3, description: 'Senior-level PM handling complex projects and guiding junior PMs.' },
                ],
            },
            {
                name: 'Senior Project Manager',
                description: 'Drives high-complexity projects and cross-functional initiatives while upholding delivery excellence standards.',
                scope: 'Owns: Complex project outcomes, senior-level stakeholder reporting, crisis management. Supports: Mentorship of junior staff and process optimization.',
                levels: [
                    { levelName: 'L1', levelOrder: 1, description: 'Leading business-critical projects across departments.' },
                    { levelName: 'L2', levelOrder: 2, description: 'Directing complex transformations and cross-functional programmes.' },
                    { levelName: 'L3', levelOrder: 3, description: 'Expert PM setting standards for project delivery excellence.' },
                ],
            },
            {
                name: 'Programme Manager',
                description: 'Orchestrates a portfolio of related projects to deliver strategic benefits and optimize organizational resources.',
                scope: 'Owns: Programme roadmap, inter-project dependency mapping, benefits realization. Supports: Executive leadership in strategic planning and resource forecasting.',
                levels: [
                    { levelName: 'L1', levelOrder: 1, description: 'Managing a portfolio of standard related projects.' },
                    { levelName: 'L2', levelOrder: 2, description: 'Leading strategic programmes with multi-million dollar budgets.' },
                    { levelName: 'L3', levelOrder: 3, description: 'Strategic programme leader driving organizational transformation.' },
                ],
            },
        ],
    },
];

async function main() {
    console.log('Start seeding JobFamilies...');
    for (const family of jobFamilies) {
        await prisma.jobFamily.upsert({
            where: { name: family.name },
            update: { description: family.description },
            create: {
                name: family.name,
                description: family.description,
            },
        });
    }
    console.log('JobFamilies seeded.');

    console.log('Start seeding Roles and Levels...');
    for (const familyData of rolesData) {
        const jobFamily = await prisma.jobFamily.findUnique({
            where: { name: familyData.jobFamilyName },
        });

        if (!jobFamily) {
            console.error(`JobFamily ${familyData.jobFamilyName} not found!`);
            continue;
        }

        for (const roleData of familyData.roles) {
            // Find or create role
            let role = await prisma.role.findFirst({
                where: {
                    jobFamilyId: jobFamily.id,
                    name: roleData.name,
                },
            });

            const descriptionWithScope = `${roleData.description}\n\nScope:\n${roleData.scope}`;

            if (role) {
                role = await prisma.role.update({
                    where: { id: role.id },
                    data: { description: descriptionWithScope },
                });
                console.log(`Updated Role: ${role.name}`);
            } else {
                role = await prisma.role.create({
                    data: {
                        jobFamilyId: jobFamily.id,
                        name: roleData.name,
                        description: descriptionWithScope,
                    },
                });
                console.log(`Created Role: ${role.name}`);
            }

            // Populate RoleLevels
            for (const levelData of roleData.levels) {
                const level = await prisma.roleLevel.findFirst({
                    where: {
                        roleId: role.id,
                        levelName: levelData.levelName,
                    },
                });

                if (level) {
                    await prisma.roleLevel.update({
                        where: { id: level.id },
                        data: {
                            levelOrder: levelData.levelOrder,
                            description: levelData.description,
                        },
                    });
                } else {
                    await prisma.roleLevel.create({
                        data: {
                            roleId: role.id,
                            levelName: levelData.levelName,
                            levelOrder: levelData.levelOrder,
                            description: levelData.description,
                        },
                    });
                }
            }
            console.log(`  Seeded ${roleData.levels.length} levels for ${roleData.name}`);
        }
    }

    console.log('Seeding finished.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
