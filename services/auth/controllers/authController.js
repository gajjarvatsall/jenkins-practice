const jwt = require("jsonwebtoken");
const Joi = require("joi");
const User = require("../models/User");

const cookieName = process.env.COOKIE_NAME || "token";

function signToken(user) {
  return jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
}

const signupSchema = Joi.object({
  name: Joi.string().min(2).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

exports.signup = async (req, res) => {
  const { error, value } = signupSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });

  const exists = await User.findOne({ email: value.email });
  if (exists) return res.status(409).json({ error: "Email already in use" });

  const user = await User.create(value);
  const token = signToken(user);

  res
    .cookie(cookieName, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
    })
    .status(201)
    .json({ user: user.toJSON() });
};

exports.login = async (req, res) => {
  const { error, value } = loginSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });

  const user = await User.findOne({ email: value.email });
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const isValid = await user.comparePassword(value.password);
  if (!isValid) return res.status(401).json({ error: "Invalid credentials" });

  const token = signToken(user);

  res
    .cookie(cookieName, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24 * 7,
    })
    .json({ user: user.toJSON() });
};

exports.current = async (req, res) => {
  // protect middleware attaches req.user
  res.json({ user: req.user });
};
