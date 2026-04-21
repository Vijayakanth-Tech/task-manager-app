const Queue = require("bull");

const emailQueue = new Queue("email", {
  redis: {
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
  },
});
module.exports = emailQueue;
