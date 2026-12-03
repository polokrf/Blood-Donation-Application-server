const { getVectorStore } = require("../modules/ai/vector-store/vector.store");

const testVectorSearch = async () => {
  try {
    console.log('Initializing Vector Store...');

    const vectorStore = await getVectorStore();

    const query = 'What skills does Polok Kumar have?';

    console.log('\nSearching:', query);

    const results = await vectorStore.similaritySearch(query, 3);

    console.log('\nSearch Successful!');
    console.log('Results Found:', results.length);

    results.forEach((doc, index) => {
      console.log(`\n========== RESULT ${index + 1} ==========`);

      console.log('Content:', doc.pageContent);
      console.log('Metadata:', doc.metadata);
    });
  } catch (error) {
    console.error('Vector Search Error:', error.message);
  }
};

testVectorSearch();
