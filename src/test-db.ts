import { prisma } from './config/prisma.js';

async function testConnection() {
  try {
    console.log('🔌 Testing database connection...');

    // Test 1: Check connection
    await prisma.$connect();
    console.log('✅ Database connected successfully!');

    // Test 2: Check if User table exists
    const userCount = await prisma.user.count();
    console.log(`📊 Current users in database: ${userCount}`);

    // Test 3: Try to create a test user
    console.log('👤 Creating test user...');
    const testUser = await prisma.user.create({
      data: {
        name: 'Test User',
        email: 'test@example.com',
        password: 'hashed_password_here',
      },
    });
    console.log('✅ Test user created:', testUser.id, testUser.email);

    // Test 4: Read the user back
    const foundUser = await prisma.user.findUnique({
      where: { email: 'test@example.com' },
    });
    console.log('✅ User found:', foundUser?.name);

    // Test 5: Clean up - delete test user
    await prisma.user.delete({
      where: { email: 'test@example.com' },
    });
    console.log('🧹 Test user cleaned up');

    console.log(
      '\n✅ All tests passed! Your Prisma setup is working perfectly.',
    );
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await prisma.$disconnect();
    console.log('🔌 Database connection closed');
  }
}

testConnection();
