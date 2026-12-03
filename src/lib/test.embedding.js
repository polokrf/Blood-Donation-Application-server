const generateEmbedding = require('../modules/ai/embedding/embedding.service');

require('dotenv').config();


const testEmbedding = async () => {
  try {
    const text = 'Blood donation is a noble act.';

    console.log('Generating Embedding...');

    const embedding = await generateEmbedding(text);

    console.log('Embedding Generated Successfully!');

    console.log('Vector Dimension:', embedding.length);

    console.log('First 10 Values:', embedding.slice(0, 10));
  } catch (error) {
    console.error('Test Failed:', error.message);
  }
};

testEmbedding();
