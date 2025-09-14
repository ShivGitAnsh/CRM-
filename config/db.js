// config/db.js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // process.env.MONGO_URI will be your connection string from the .env file
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // These options are often no longer required in newer versions of Mongoose,
      // but including them won't hurt and can prevent warnings in some cases.
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(error);
    process.exit(1); // Exit the process with failure (1)
  }
};

module.exports = connectDB;