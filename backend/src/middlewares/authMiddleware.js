const User = require("../models/User");
const Session = require("../models/Session");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");
const { verifyToken } = require("../utils/jwt");

const protect = asyncHandler(async (req, _res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new AppError("Authentication required", 401);
  }

  const token = authHeader.split(" ")[1];
  const payload = verifyToken(token);

  const session = await Session.findOne({
    userId: payload.sub,
    tokenId: payload.jti,
    expiresAt: { $gt: new Date() },
  });

  if (!session) {
    throw new AppError("Session expired or invalid", 401);
  }

  const user = await User.findById(payload.sub).select("-password");

  if (!user) {
    throw new AppError("User no longer exists", 401);
  }

  req.user = user;
  req.session = session;

  next();
});

module.exports = {
  protect,
};
