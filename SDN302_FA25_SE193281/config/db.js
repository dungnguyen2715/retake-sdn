require("dotenv").config();
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connection to MongoDB successful");
  } catch (error) {
    console.error("Connection to MongoDB failed", error);
  }
};

module.exports = connectDB;
