const Task = require("../models/task.model");
const User = require("../models/user.model");

exports.createTask = async (data, userId) => {
  return Task.create({ ...data, userId: userId });
};

exports.getTasks = async (user, query) => {
  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 5;
  const offset = (page - 1) * limit;
  const condition = user.role === "admin" ? {} : { userId: user.id };
  const { count, rows } = await Task.findAndCountAll({
    where: condition,
    limit,
    offset,
    order: [["createdAt", "DESC"]],
  });
  return {
    total: count,
    page,
    totalPages: Math.ceil(count / limit),
    data: rows,
  };
};

exports.getTaskById = async (id, user) => {
  const condition =
    user.role === "admin" ? { id } : { id: id, userId: user.id };
  const task = await Task.findOne({
    where: condition,
    include: [{ model: User, attributes: ["id", "name", "email"] }],
  });
  if (!task) throw new Error("Task not found");
  return task;
};

exports.updateTask = async (id, data, user) => {
  const condition =
    user.role === "admin" ? { id } : { id: id, userId: user.id };
  const task = await Task.findOne({ where: condition });
  if (!task) throw new Error("Task not found");
  await task.update(data);
  return task;
};

exports.deleteTask = async (id, user) => {
  const condition =
    user.role === "admin" ? { id } : { id: id, userId: user.id };
  const task = await Task.findOne({ where: condition });
  if (!task) throw new Error("Task not found");
  await task.destroy();
  return { message: "Task deleted successfully" };
};
