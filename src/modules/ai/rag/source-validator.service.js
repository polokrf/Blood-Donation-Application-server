const validateSources = (usedChunkIndexes, retrievedDocs) => {
  if (!Array.isArray(usedChunkIndexes)) {
    return [];
  }

  // Retrieved documents থেকে valid chunk indexes সংগ্রহ
  const availableChunkIndexes = new Set(
    retrievedDocs.map(([doc]) => doc.metadata.chunkIndex),
  );

  // AI-এর দেওয়া indexes যাচাই
  const validChunkIndexes = usedChunkIndexes.filter(
    index => Number.isInteger(index) && availableChunkIndexes.has(index),
  );

  // Duplicate index বাদ দেওয়া
  return [...new Set(validChunkIndexes)];
};

module.exports = validateSources;
