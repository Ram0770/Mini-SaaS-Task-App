const jwt = require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");

const getJwtSecret = () => {
  if (process.env.JWT_SECRET) {
    return process.env.JWT_SECRET;
  }

  if (process.env.NODE_ENV !== "production") {
    return "focusforge-dev-secret";
  }

  throw new Error("JWT_SECRET is required in production");
};

const buildToken = (userId) => {
  const tokenId = uuidv4();
  const token = jwt.sign({ sub: userId.toString(), jti: tokenId }, getJwtSecret(), {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

  return { token, tokenId };
};

const verifyToken = (token) => jwt.verify(token, getJwtSecret());

module.exports = {
  buildToken,
  verifyToken,
};
