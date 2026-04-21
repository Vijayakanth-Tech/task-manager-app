const redis = require("redis");

const client = redis.createClient({
  url: process.env.REDIS_URL,
});

client.on("connect", () => {
  console.log("Redis client connected");
});
client.on("error", () => {
  console.log("Redis client error");
});
client.connect();

module.exports = client;
