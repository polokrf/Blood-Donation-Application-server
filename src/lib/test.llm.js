const createLLM = require('../modules/ai/llm.config');

const testLLM = async () => {
  try {
    console.log('Connecting to OpenRouter...');

    const llm = await createLLM();

    const response = await llm.invoke([
      {
        role: 'system',
        content:
          'You are a helpful Blood Donation Assistant. Answer in Bengali.',
      },
      {
        role: 'user',
        content: 'রক্তদানের আগে কী কী প্রস্তুতি নেওয়া উচিত?',
      },
    ]);

    console.log('\nAI Response:');

    console.log(response.content);

    console.log('\nOpenRouter connection successful!');
  } catch (error) {
    console.error('OpenRouter Error:', error.message);
  }
};

testLLM();
