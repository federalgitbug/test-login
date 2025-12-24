const { MongoMemoryServer } = require('mongodb-memory-server');
let mongod = null;

module.exports = {
  start: async () => {
    if (mongod) return mongod.getUri();
    mongod = await MongoMemoryServer.create();
    return mongod.getUri();
  },
  stop: async () => {
    if (mongod) {
      await mongod.stop();
      mongod = null;
    }
  }
};
