const userService = require("../services/user.services");
exports.getFilteredUsers = async (req, res) => {
  try {
    const users = await userService.getFilteredUsers(req.query);
    res.status(200).json({ status: "success", data: users });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
