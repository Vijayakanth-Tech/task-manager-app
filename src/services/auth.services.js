const User = require("../models/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const redis = require("../config/redis");

exports.registerUser = async (data) => {
  const { name, email, role, password, profile } = data;
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.findOne({ where: { email } });

  const keys = await redis.keys("users:*");
  if (keys.length > 0) await redis.del(keys);
  if (user) {
    throw new Error("User already exists");
  }
  return User.create({
    name,
    email,
    role: role || "user",
    password: hashedPassword,
    profile,
  });
};

exports.loginUser = async (data) => {
  const { email, password } = data;
  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new Error("User not found");
  }
  const isValidPassword = await bcrypt.compare(password, user.password);
  if (!isValidPassword) {
    throw new Error("Invalid password");
  }
  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
  );
  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token: token,
  };
};
