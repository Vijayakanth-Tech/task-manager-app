const { DataTypes } = require("sequelize");
const sequilize = require("../config/db");

const User = sequilize.define("User", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.STRING,
    defaultValue: "user",
  },
  profile: {
    type: DataTypes.JSONB,
    defaultValue: {},
  },
});
module.exports = User;
