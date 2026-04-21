const express = require("express");
const authController = require("../controllers/auth.controller");
const router = express.Router();
const validate = require("../middlewares/validator.middleware");
const { registerSchema } = require("../validators/auth.validator");

router.post("/register", validate(registerSchema), authController.register);
router.post("/login", authController.login);

module.exports = router;
