const jwt = require("jsonwebtoken");

const Session = require("../models/Session");
const { buildToken } = require("../utils/jwt");

const parseExpirationDate = (token) => {
  const decoded = jwt.decode(token);
  return new Date(decoded.exp * 1000);
};

const createSession = async (userId) => {
  const { token, tokenId } = buildToken(userId);

  await Session.create({
    userId,
    tokenId,
    expiresAt: parseExpirationDate(token),
  });

  return token;
};

module.exports = {
  createSession,
};
