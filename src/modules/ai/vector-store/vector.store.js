const { MongoDBAtlasVectorSearch } = require("@langchain/mongodb");
const { COLLECTIONS } = require("../../../database/collections");
const { getCollection } = require("../../../database/mongo");
const generateEmbedding = require("../embedding/embedding.service");

const INDEX_NAME = 'vector_index';
const VECTOR_DIMENSIONS = 4096;

// Custom OpenRouter Embedding Adapter
const embeddings = {
  async embedQuery(text) {
    const vector = await generateEmbedding(text);

    if (vector.length !== VECTOR_DIMENSIONS) {
      throw new Error(
        `Invalid embedding dimension. Expected ${VECTOR_DIMENSIONS}, received ${vector.length}`,
      );
    }

    return vector;
  },

  async embedDocuments(texts) {
    const vectors = [];

    for (const text of texts) {
      const vector = await embeddings.embedQuery(text);
      vectors.push(vector);
    }

    return vectors;
  },
};

// Singleton Vector Store
let vectorStoreInstance = null;
  
const getVectorStore = async () => {
  if (vectorStoreInstance) {
    return vectorStoreInstance;
  }

  try {
    const collection = await getCollection(COLLECTIONS.KNOWLEDGE_VECTORS)

    
     vectorStoreInstance = new MongoDBAtlasVectorSearch(embeddings, {
       collection,
       indexName: INDEX_NAME,
       textKey: 'text',
       embeddingKey:'embedding'
     });

     console.log('MongoDB Atlas Vector Store initialized');

     return vectorStoreInstance;

  } catch (error) {
     vectorStoreInstance = null;

     console.error('Vector Store Initialization Error:', error.message);

     throw error;
  }
}

module.exports = {
  getVectorStore,
};


