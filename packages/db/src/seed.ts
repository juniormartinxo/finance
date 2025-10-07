import { prisma } from './index';
import { TransactionType } from '@prisma/client';

async function main() {
  console.log('🌱 Starting database seed...');

  // Create sample companies
  const company1 = await prisma.company.create({
    data: {
      name: 'Tech Solutions Inc',
      taxId: '12.345.678/0001-90',
    },
  });

  const company2 = await prisma.company.create({
    data: {
      name: 'Marketing Agency Ltd',
      taxId: '98.765.432/0001-10',
    },
  });

  console.log('✅ Companies created');

  // Create sample categories
  const category1 = await prisma.category.create({
    data: {
      name: 'Software Licenses',
      type: TransactionType.RECURRING,
      color: '#3b82f6',
    },
  });

  const category2 = await prisma.category.create({
    data: {
      name: 'Marketing Services',
      type: TransactionType.INSTALLMENT,
      color: '#8b5cf6',
    },
  });

  const category3 = await prisma.category.create({
    data: {
      name: 'Consulting',
      type: TransactionType.ONE_TIME,
      color: '#10b981',
    },
  });

  console.log('✅ Categories created');

  // Create sample transactions
  await prisma.transaction.create({
    data: {
      description: 'AWS Cloud Services',
      amount: 299.99,
      type: TransactionType.RECURRING,
      dueDate: new Date('2025-11-01'),
      companyId: company1.id,
      categoryId: category1.id,
      paid: false,
    },
  });

  await prisma.transaction.create({
    data: {
      description: 'Adobe Creative Cloud',
      amount: 54.99,
      type: TransactionType.RECURRING,
      dueDate: new Date('2025-10-15'),
      companyId: company1.id,
      categoryId: category1.id,
      paid: true,
      paymentDate: new Date('2025-10-14'),
    },
  });

  // Create parent transaction for installments
  const parentTransaction = await prisma.transaction.create({
    data: {
      description: 'Marketing Campaign',
      amount: 3000.00,
      type: TransactionType.INSTALLMENT,
      dueDate: new Date('2025-10-10'),
      companyId: company2.id,
      categoryId: category2.id,
      currentInstallment: 1,
      totalInstallments: 6,
      paid: true,
      paymentDate: new Date('2025-10-09'),
    },
  });

  // Create installment transactions
  for (let i = 2; i <= 6; i++) {
    const dueDate = new Date('2025-10-10');
    dueDate.setMonth(dueDate.getMonth() + (i - 1));

    await prisma.transaction.create({
      data: {
        description: 'Marketing Campaign',
        amount: 500.00,
        type: TransactionType.INSTALLMENT,
        dueDate,
        companyId: company2.id,
        categoryId: category2.id,
        currentInstallment: i,
        totalInstallments: 6,
        parentTransactionId: parentTransaction.id,
        paid: false,
      },
    });
  }

  await prisma.transaction.create({
    data: {
      description: 'Business Consulting',
      amount: 1500.00,
      type: TransactionType.ONE_TIME,
      dueDate: new Date('2025-10-20'),
      companyId: company1.id,
      categoryId: category3.id,
      paid: false,
    },
  });

  console.log('✅ Transactions created');
  console.log('🎉 Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
