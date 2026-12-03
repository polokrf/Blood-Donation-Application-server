const ragChain = require('../modules/ai/rag/rag-chain.service');

const testQuestions = async () => {
  const questions = [
    'What backend technologies does Polok know?',
    "What is Polok's favorite programming language?",
  ];

  for (const question of questions) {
    try {
      console.log('\n================================');
      console.log('Question:', question);

      const result = await ragChain(question);

      console.log('\nAI Answer:');
      console.log(result.answer);

      console.log('\nSources:');
      console.log(result.sources);
    } catch (error) {
      console.error('Test Failed:', error.message);
    }
  }
};

testQuestions();
