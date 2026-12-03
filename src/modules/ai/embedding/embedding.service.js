const env = require("../../../config/env");

const EMBEDDING_URL = 'https://openrouter.ai/api/v1/embeddings';

const generateEmbedding = async text => {
  try {
    if (!text || typeof text !== 'string') {
      throw new Error('Valid text is required');
    }

    const response = await fetch(EMBEDDING_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.openRouter_api_key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: env.openRouter_embedding_model,
        input: text,
        encoding_format: 'float',
      }),
    });

    const result = await response.json();

    // // Debugging information
    // console.log('HTTP Status:', response.status);
    // console.log('API Response:', JSON.stringify(result, null, 2));

    if (!response.ok) {
      throw new Error(
        result.error?.message ||
          result.message ||
          `Embedding API failed: ${response.status}`,
      );
    }

    const embedding = result?.data?.[0]?.embedding;

    if (!Array.isArray(embedding) || embedding.length === 0) {
      throw new Error('Invalid embedding response');
    }

    return embedding;
  } catch (error) {
     console.error("Embedding Error:", error.message);
    throw error;
  }
  }

  module.exports = generateEmbedding
