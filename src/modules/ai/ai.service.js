const groq = require('../../config/groq');
const BLOODLIFE_SYSTEM_PROMPT = require('./ai.prompt');

async function ask(prompt) {
  const completion = await groq.chat.completions.create({
    model: 'llama-3.1-8b-instant',
    messages: [
      { role: 'system', content: BLOODLIFE_SYSTEM_PROMPT },
      { role: 'user', content: prompt },
    ],
    max_tokens: 500,
  });

  return completion.choices[0].message.content;
}

module.exports = { ask };
