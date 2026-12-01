const aiService = require('./ai.service');

const ask = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(404).send({ text: 'prompt is not found' });
    }

    const text = await aiService.ask(prompt);
    return res.send({ text });
  } catch (error) {
    console.error(error);
    return res.send({ err: error });
  }
};

module.exports = { ask };
