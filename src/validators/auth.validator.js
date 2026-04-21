const joi = require("joi");

exports.registerSchema = joi.object({
  name: joi.string().min(3).required(),
  email: joi.string().email().required(),
  password: joi.string().min(6).required(),

  profile: joi.object({
    skills: joi.array().items(joi.string()),
    experience: joi.number(),
  }),
});
