// Database connection bootstrap for MongoDB.
import mongoose from 'mongoose'; // FIXED

// Opens a single Mongoose connection used by the whole API.
export async function connectDB() { // FIXED
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected'); // FIXED
  } catch (error) {
    console.error('MongoDB Connection Failed:', error.message); // FIXED
    process.exit(1);
  }
}
