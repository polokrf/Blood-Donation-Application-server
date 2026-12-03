const createLLM = require("../llm.config");

const { getVectorStore } = require("../vector-store/vector.store");
const validateSources = require("./source-validator.service");

const MIN_SIMILARITY_SCORE = 0.65;

const ragChain = async (question) => {
  try {
    if (!question || typeof question !== 'string') {
      throw new Error('Valid question is required');
    }

    const chatModel = createLLM();

    const vectorStore = await getVectorStore()

   const retrievedDocs = await vectorStore.similaritySearchWithScore(
     question,
     4,
    );

    // console.log('\nRetrieval Scores:');

    // retrievedDocs.forEach(([doc, score]) => {
    //   console.log({
    //     chunkIndex: doc.metadata.chunkIndex,
    //     score,
    //   });
    // });


  
    
    const relevantDocs = retrievedDocs

    if (!relevantDocs.length) {
      return {
        answer: 'I could not find relevant information in the knowledge base.',
        sources: [],
      };
    }
    
    const context = relevantDocs.map(([doc]) => doc.pageContent).join('\n\n');


 const structuredModel = chatModel.withStructuredOutput({
        type: 'object',
        properties: {
          answer: {
            type: 'string',
            description:
              "Answer the user's question using the provided context.",
          },
          usedChunkIndexes: {
            type: 'array',
            items: {
              type: 'number',
            },
            description: 'Chunk indexes that directly support the answer.',
          },
        },
        required: ['answer', 'usedChunkIndexes'],
        additionalProperties: false,
      });


    const prompt = `
You are a helpful AI assistant.

Answer the user's question using ONLY the provided context.

Rules:
- Do not invent information.
- If the answer is not available in the context, say you don't know.
- Give clear and accurate answers.
- Do not assume missing information.
- Return the answer and the indexes of the context chunks that directly support it.
- If the context does not contain the answer, say so and return an empty usedChunkIndexes array.
- Never include a chunk index unless that chunk supports the answer.

Context:
${context}

User Question:
${question}

Answer:
`;

    const response = await structuredModel.invoke(prompt);

    // console.log('\nStructured LLM Response:');
    // console.log(response);

    const validChunkIndexes = validateSources(
      response.usedChunkIndexes,
      relevantDocs,
    );

  return {
    answer: response.answer,
    usedChunkIndexes: validChunkIndexes,
    sources: relevantDocs
      .filter(([doc]) =>
        response.usedChunkIndexes.includes(doc.metadata.chunkIndex),
      )
      .map(([doc, score]) => ({
        source: doc.metadata.source,
        chunkIndex: doc.metadata.chunkIndex,
        score,
      })),
  };

// Step 4: Create Prompt

  } catch (error) {
    console.error('RAG Chain Error:', error.message);
    throw error;
  }
};


module.exports = ragChain;
