import Fastify from 'fastify';
import { prisma } from '@finance/db';

const fastify = Fastify({
  logger: true
});

// Hello endpoint
fastify.get('/hello', async (request, reply) => {
  return { message: 'Hello World!' };
});

// Get all companies
fastify.get('/companies', async (request, reply) => {
  const companies = await prisma.company.findMany({
    include: {
      transactions: true,
    },
  });
  return companies;
});

// Get all transactions
fastify.get('/transactions', async (request, reply) => {
  const transactions = await prisma.transaction.findMany({
    include: {
      company: true,
      category: true,
    },
    orderBy: {
      dueDate: 'asc',
    },
  });
  return transactions;
});

// Get all categories
fastify.get('/categories', async (request, reply) => {
  const categories = await prisma.category.findMany({
    include: {
      _count: {
        select: { transactions: true },
      },
    },
  });
  return categories;
});

// Health check with database connection
fastify.get('/health', async (request, reply) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return {
      status: 'healthy',
      database: 'connected',
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    reply.code(503);
    return {
      status: 'unhealthy',
      database: 'disconnected',
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
});

const start = async () => {
  try {
    await fastify.listen({ port: 3000, host: '0.0.0.0' });
    console.log('Server listening on http://localhost:3000');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  await fastify.close();
  process.exit(0);
});

start();
