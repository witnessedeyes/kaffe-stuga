import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    // Clear existing
    await prisma.menuItem.deleteMany({});
    await prisma.menuCategory.deleteMany({});
    await prisma.adminUser.deleteMany({});

    // Create Admin
    await prisma.adminUser.create({
        data: {
            username: "admin",
            password: "password123", // Change in production!
        },
    });

    // Create Categories
    const breakfast = await prisma.menuCategory.create({
        data: { name: "Breakfast", order: 1 },
    });
    const lunch = await prisma.menuCategory.create({
        data: { name: "Lunch", order: 2 },
    });
    const dinner = await prisma.menuCategory.create({
        data: { name: "Dinner", order: 3 },
    });
    const desserts = await prisma.menuCategory.create({
        data: { name: "Desserts", order: 4 },
    });

    // Create Items
    await prisma.menuItem.createMany({
        data: [
            { name: "Biscuits and Gravy", price: 9.95, popular: true, categoryId: breakfast.id, description: "Freshly baked biscuits with homemade sausage gravy." },
            { name: "Hot Beef Sandwich", price: 14.95, popular: true, categoryId: lunch.id, description: "Classic diner favorite with mashed potatoes and brown gravy." },
            { name: "Swedish Meatballs", price: 16.50, popular: true, categoryId: dinner.id, description: "Traditional Swedish recipe with lingonberries." },
            { name: "Homemade Fruit Pie", price: 5.50, popular: true, categoryId: desserts.id, description: "Freshly baked daily selection." },
        ],
    });

    console.log("Database seeded successfully!");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
