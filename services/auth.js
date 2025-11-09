const jwt = require("jsonwebtoken");

const SECERET = process.env.SECERET;

function setUser(user) {
  return jwt.sign(
    {
      _id: user._id,
      email: user.email,
      role: user.role,
    },
    SECERET
  );
}

function getUser(token) {
  try {
    if (!token) return null;
    return jwt.verify(token, SECERET);
  } catch (err) {
    console.error("JWT verification failed:", err.message);
    return null;
  }
}

module.exports = { setUser, getUser };
