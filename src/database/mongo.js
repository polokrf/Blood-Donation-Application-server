const { MongoClient, ServerApiVersion } = require('mongodb');
const { mongo } = require('../config/env');

const client = new MongoClient(mongo.uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

let db = null;
let connectPromise = null;

async function getDb() {
  if (db) {
    return db;
  }

  if (!connectPromise) {
    connectPromise = client
      .connect()
      .then(() => {
        db = client.db(mongo.dbName);
        return db;
      })
      .catch((error) => {
        connectPromise = null;
        throw error;
      });
  }

  return connectPromise;
}

async function getCollection(name) {
  const database = await getDb();
  return database.collection(name);
}

async function connectDatabase() {
  await getDb();
}

async function closeDatabase() {
  if (!db) {
    return;
  }

  await client.close();
  db = null;
  connectPromise = null;
}

module.exports = {
  getDb,
  getCollection,
  connectDatabase,
  closeDatabase,
};
