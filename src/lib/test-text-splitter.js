const path = require('path');

const loadDocument = require('../modules/ai/document-loader/document-loader.service');

const splitDocument = require('../modules/ai/text-splitter/text-splitter.service');

const testTextSplitter = async () => {
  try {
    console.log('Testing Document Loader...');

    const filePath = path.join(__dirname, 'sample.pdf');

    const document = await loadDocument(filePath);

    console.log('Document Loaded Successfully!');

    console.log('\nTesting Text Splitter...');

    const chunks = await splitDocument(document.text);

    console.log('Text Splitting Successful!');

    console.log('Total Chunks:', chunks.length);

    chunks.forEach((chunk, index) => {
      console.log(`\n========== CHUNK ${index + 1} ==========`);
      console.log('Chunk Length:', chunk.length);
      console.log('Content:', chunk);
    });
  } catch (error) {
    console.error('Test Failed:', error.message);
  }
};

testTextSplitter();
