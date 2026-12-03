const path = require('path');

const ingestDocument = require('../modules/ai/document-ingestion/document-ingestion.service');

const testDocumentIngestion = async () => {
  try {
    console.log('Testing Document Ingestion...\n');

    const filePath = path.join(__dirname, 'sample.pdf');

    const result = await ingestDocument(filePath);

    console.log('\nIngestion Result:', result);
  } catch (error) {
    console.error('Test Failed:', error.message);
  }
};

testDocumentIngestion();
