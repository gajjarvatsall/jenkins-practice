const jwt = require("jsonwebtoken");
const User = require("../models/User");

const cookieName = process.env.COOKIE_NAME || "token";

exports.protect = async (req, res, next) => {
  const token = req.cookies && req.cookies[cookieName];
  if (!token) return res.status(401).json({ error: "Not authenticated" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    if (!user) return res.status(401).json({ error: "User not found" });
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
};
