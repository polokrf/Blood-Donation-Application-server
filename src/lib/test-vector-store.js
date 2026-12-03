const generateEmbedding = require('../modules/ai/embedding/embedding.service');
const { getVectorStore } = require('../modules/ai/vector/vector.store');

require('dotenv').config();



const testVectorStore = async () => {
  try {
    console.log('Testing Embedding...');

    const vector = await generateEmbedding(
      'Blood donation helps save human lives.',
    );

    console.log('Embedding Dimension:', vector.length);

    if (vector.length !== 4096) {
      throw new Error('Embedding dimension mismatch!');
    }

    console.log('Embedding Test Passed!');

    console.log('Testing Vector Store...');

    const vectorStore = await getVectorStore();

    console.log('Vector Store Test Passed!');
    console.log('Vector Store:', !!vectorStore);
  } catch (error) {
    console.error('Test Failed:', error.message);
  }
};

testVectorStore();
