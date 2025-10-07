"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log("🌱 Iniciando seed do banco de dados...");
    // Criar usuário de exemplo
    const user = await prisma.user.upsert({
        where: { email: "usuario@exemplo.com" },
        update: {},
        create: {
            email: "usuario@exemplo.com",
            name: "Usuário Exemplo",
            password: "senha123", // Em produção, usar hash
        },
    });
    console.log(`👤 Usuário criado: ${user.email}`);
    // Criar categorias
    const categories = [
        { name: "Alimentação", type: "expense", color: "#3b82f6", icon: "🍽️" },
        { name: "Moradia", type: "expense", color: "#10b981", icon: "🏠" },
        { name: "Transporte", type: "expense", color: "#f59e0b", icon: "🚗" },
        { name: "Entretenimento", type: "expense", color: "#8b5cf6", icon: "🎬" },
        { name: "Saúde", type: "expense", color: "#ef4444", icon: "🏥" },
        { name: "Educação", type: "expense", color: "#06b6d4", icon: "📚" },
        { name: "Outros", type: "expense", color: "#6b7280", icon: "🔧" },
        { name: "Salário", type: "income", color: "#22c55e", icon: "💰" },
        { name: "Freelance", type: "income", color: "#84cc16", icon: "💻" },
        { name: "Investimentos", type: "income", color: "#eab308", icon: "📈" },
    ];
    for (const category of categories) {
        await prisma.category.upsert({
            where: { name_userId: { name: category.name, userId: user.id } },
            update: {},
            create: {
                ...category,
                userId: user.id,
            },
        });
    }
    console.log("📂 Categorias criadas");
    // Criar cartões
    const cards = [
        {
            name: "Cartão Santander",
            bank: "Santander",
            limit: 5000,
            closingDay: 5,
            dueDay: 12,
            color: "#dc2626",
        },
        {
            name: "Cartão Itaú",
            bank: "Itaú",
            limit: 3000,
            closingDay: 10,
            dueDay: 17,
            color: "#2563eb",
        },
        {
            name: "Cartão Itaú Black",
            bank: "Itaú",
            limit: 8000,
            closingDay: 15,
            dueDay: 22,
            color: "#1f2937",
        },
        {
            name: "Cartão Mercado Pago",
            bank: "Mercado Pago",
            limit: 2000,
            closingDay: 20,
            dueDay: 27,
            color: "#fbbf24",
        },
    ];
    for (const card of cards) {
        await prisma.card.upsert({
            where: { name_userId: { name: card.name, userId: user.id } },
            update: {},
            create: {
                ...card,
                userId: user.id,
            },
        });
    }
    console.log("💳 Cartões criados");
    // Buscar categorias e cartões criados
    const allCategories = await prisma.category.findMany({
        where: { userId: user.id },
    });
    const allCards = await prisma.card.findMany({
        where: { userId: user.id },
    });
    const findCategory = (name) => allCategories.find((c) => c.name === name)?.id || allCategories[0].id;
    const findCard = (name) => allCards.find((c) => c.name === name)?.id;
    // Criar transações de exemplo
    const transactions = [
        // Receitas
        {
            description: "Salário",
            amount: 7500,
            type: "income",
            date: new Date("2025-01-05"),
            categoryId: findCategory("Salário"),
            isRecurring: true,
            recurringDay: 5,
        },
        {
            description: "Freelance - Desenvolvimento Web",
            amount: 2500,
            type: "income",
            date: new Date("2025-01-15"),
            categoryId: findCategory("Freelance"),
        },
        // Despesas fixas
        {
            description: "Aluguel",
            amount: 1500,
            type: "expense",
            date: new Date("2025-01-05"),
            categoryId: findCategory("Moradia"),
            isRecurring: true,
            recurringDay: 5,
        },
        {
            description: "Condomínio",
            amount: 350,
            type: "expense",
            date: new Date("2025-01-10"),
            categoryId: findCategory("Moradia"),
            isRecurring: true,
            recurringDay: 10,
        },
        {
            description: "Conta de Luz",
            amount: 185.4,
            type: "expense",
            date: new Date("2025-01-10"),
            categoryId: findCategory("Moradia"),
        },
        {
            description: "Conta de Água",
            amount: 95.8,
            type: "expense",
            date: new Date("2025-01-12"),
            categoryId: findCategory("Moradia"),
        },
        {
            description: "Internet",
            amount: 99.9,
            type: "expense",
            date: new Date("2025-01-08"),
            categoryId: findCategory("Moradia"),
            isRecurring: true,
            recurringDay: 8,
        },
        // Despesas no cartão
        {
            description: "Supermercado Extra",
            amount: 342.5,
            type: "expense",
            date: new Date("2025-01-15"),
            categoryId: findCategory("Alimentação"),
            cardId: findCard("Cartão Santander"),
        },
        {
            description: "Posto de Gasolina",
            amount: 280,
            type: "expense",
            date: new Date("2025-01-18"),
            categoryId: findCategory("Transporte"),
            cardId: findCard("Cartão Itaú"),
        },
        {
            description: "Netflix",
            amount: 39.9,
            type: "expense",
            date: new Date("2025-01-12"),
            categoryId: findCategory("Entretenimento"),
            cardId: findCard("Cartão Itaú"),
            isRecurring: true,
            recurringDay: 12,
        },
        {
            description: "Spotify",
            amount: 19.9,
            type: "expense",
            date: new Date("2025-01-10"),
            categoryId: findCategory("Entretenimento"),
            cardId: findCard("Cartão Mercado Pago"),
            isRecurring: true,
            recurringDay: 10,
        },
        {
            description: "Jantar Restaurante",
            amount: 145.8,
            type: "expense",
            date: new Date("2025-01-20"),
            categoryId: findCategory("Alimentação"),
            cardId: findCard("Cartão Itaú Black"),
        },
        {
            description: "Farmácia",
            amount: 67.5,
            type: "expense",
            date: new Date("2025-01-14"),
            categoryId: findCategory("Saúde"),
            cardId: findCard("Cartão Santander"),
        },
        {
            description: "Uber",
            amount: 32.4,
            type: "expense",
            date: new Date("2025-01-16"),
            categoryId: findCategory("Transporte"),
            cardId: findCard("Cartão Mercado Pago"),
        },
        // Compra parcelada
        {
            description: "Notebook Dell",
            amount: 2999.99,
            type: "expense",
            date: new Date("2025-01-10"),
            categoryId: findCategory("Outros"),
            cardId: findCard("Cartão Itaú Black"),
            installmentNumber: 1,
            totalInstallments: 12,
            installmentId: "notebook-dell-001",
        },
    ];
    for (const transaction of transactions) {
        await prisma.transaction.create({
            data: {
                ...transaction,
                userId: user.id,
            },
        });
    }
    // Criar parcelas restantes para o notebook
    const installmentId = "notebook-dell-001";
    const installmentValue = 2999.99 / 12;
    const notebookCategory = findCategory("Outros");
    const itauBlackCard = findCard("Cartão Itaú Black");
    for (let i = 2; i <= 12; i++) {
        const installmentDate = new Date("2025-01-10");
        installmentDate.setMonth(installmentDate.getMonth() + (i - 1));
        await prisma.transaction.create({
            data: {
                description: "Notebook Dell",
                amount: installmentValue,
                type: "expense",
                date: installmentDate,
                categoryId: notebookCategory,
                cardId: itauBlackCard,
                installmentNumber: i,
                totalInstallments: 12,
                installmentId,
                userId: user.id,
            },
        });
    }
    console.log("💸 Transações criadas");
    console.log("✅ Seed concluído com sucesso!");
}
main()
    .then(async () => {
    await prisma.$disconnect();
})
    .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
});
//# sourceMappingURL=seed.js.map