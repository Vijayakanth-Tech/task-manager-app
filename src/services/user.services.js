const User = require("../models/user.model");
const { Op, Sequelize } = require("sequelize");
const redis = require("../config/redis");
exports.getFilteredUsers = async (query) => {
  const cacheKey = `users:${JSON.stringify(query || {})}`;
  const cacheData = await redis.get(cacheKey);
  if (cacheData) {
    return JSON.parse(cacheData);
  }
  console.log("NOT USING CACHE");
  const { name, email, skill } = query;

  let where = {};

  if (email) {
    where.email = email;
  }

  if (name) {
    where.name = {
      [Op.iLike]: `%${name}%`,
    };
  }

  // 🔥 DEBUG
  console.log("WHERE BEFORE SKILL:", where);

  if (skill) {
    where[Op.and] = Sequelize.literal(`profile->'skills' ? '${skill}'`);
  }

  console.log("FINAL WHERE:", where);
  const users = await User.findAll({ where });

  await redis.set(cacheKey, JSON.stringify(users), {
    EX: 60,
  });

  return users;
};
