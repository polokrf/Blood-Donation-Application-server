const path = require('path');

const loadDocument = require('../modules/ai/document-loader/document-loader.service');

const testDocumentLoader = async () => {
  try {
    console.log('Testing Document Loader...');

    const filePath = path.join(__dirname, 'sample.pdf');

    const result = await loadDocument(filePath);

    console.log('Document Loading Successful!');
    console.log('Metadata:', result.metadata);
    console.log('Extracted Text:', result.text);
  } catch (error) {
    console.error('Test Failed:', error.message);
  }
};

testDocumentLoader();
