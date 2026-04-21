const express = require("express");
const taskController = require("../controllers/task.controller");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");

router.post("/create", auth, taskController.createTask);
router.get("/get", auth, taskController.getTasks);
router.get("/:id", auth, taskController.getTask);
router.put("/:id", auth, taskController.updateTask);
router.delete("/:id", auth, taskController.deleteTask);
module.exports = router;
