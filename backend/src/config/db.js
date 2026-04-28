const mongoose = require("mongoose");

const connectDatabase = async () => {
  const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/focusforge";

  try {
    await mongoose.connect(mongoUri, {
      autoIndex: process.env.NODE_ENV !== "production",
    });
  } catch (error) {
    throw new Error(
      `Unable to connect to MongoDB at ${mongoUri}. Start MongoDB locally or set MONGODB_URI in backend/.env.`
    );
  }

  console.log("MongoDB connected");
};

module.exports = connectDatabase;
