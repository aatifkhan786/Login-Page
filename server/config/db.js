// server/config/db.js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Attempt to connect using the URI from .env file
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    // Agar connect nahi hua toh server band kar do
    process.exit(1); 
  }
};

module.exports = connectDB;