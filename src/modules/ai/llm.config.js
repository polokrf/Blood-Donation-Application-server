const { ChatOpenRouter } = require('@langchain/openrouter');
const env = require('../../config/env');

const createLLM = () => {
  const llm = new ChatOpenRouter({
    model: 'google/gemini-3.7-flash',
    temperature: 0.3,
    maxTokens: 1000,
    apiKey: env.openRouter_api_key,
  });

  return llm;
};

module.exports = createLLM;
