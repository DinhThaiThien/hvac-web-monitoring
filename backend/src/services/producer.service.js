const getRedisConnection = require( '../db/redisConnection');
const redis = getRedisConnection(); 

async function pushToStream(event) {
  await redis.xadd(
    "data_stream", 
    "MAXLEN", "~", "100000",
    "*",           
    ...event
  );
}

module.exports = pushToStream;