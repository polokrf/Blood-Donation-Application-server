const loadDocument = require("../document-loader/document-loader.service");
const splitDocument = require("../text-splitter/text-splitter.service");
const { getVectorStore } = require("../vector-store/vector.store");

const ingestDocument = async (filePath) => {
  try {
    console.log('Loading Document...');

    const document = await loadDocument(filePath)

    console.log('Splitting Document...');
    
    const chunks = await splitDocument(document.text)

    console.log('Total Chunks:', chunks.length);


   const documents = chunks.map((chunk, index) => ({
     pageContent: chunk,
     metadata: {
       ...document.metadata,
       chunkIndex: index,
     },
   }));
    
    console.log('Initializing Vector Store...');
    
    const vectorStore = await getVectorStore();
    
    console.log('Generating Embeddings and Storing Vectors...');
    

    await vectorStore.addDocuments(documents);

    console.log('Document Ingestion Successful!');

    return {
      source: document.metadata.source,
      totalChunks: chunks.length,
    };
    
  } catch (error) {
      console.error('Document Ingestion Error:', error.message);
      throw error;
  }
}

module.exports = ingestDocument;