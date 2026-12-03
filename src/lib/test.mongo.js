const { connectDatabase, closeDatabase } = require('../database/mongo');

const testMongo = async () => {
  try {
    console.log('Testing MongoDB Connection...');

    await connectDatabase();

    console.log('MongoDB Connection Successful!');
  } catch (error) {
    console.error('MongoDB Connection Failed:', error);
  } finally {
    await closeDatabase();
  }
};

testMongo();
