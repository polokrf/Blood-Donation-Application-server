const { RecursiveCharacterTextSplitter } = require("@langchain/textsplitters");

const CHUNK_SIZE = 1000;
const CHUNK_OVERLAP = 200;


const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 1000,
  chunkOverlap:200
})


const splitDocument = async (text) => {
  try {
     if (!text || typeof text !== 'string') {
       throw new Error('Valid document text is required');
    }
    
    const chunks = await splitter.splitText(text)

      if (!chunks.length) {
        throw new Error('No chunks generated from document');
      }

    return  chunks
  } catch (error) {
     console.error('Text Splitting Error:', error.message);
     throw error;
  }
}

module.exports = splitDocument;