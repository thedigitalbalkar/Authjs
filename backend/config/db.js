import mongoose from 'mongoose'; // FIXED

export async function connectDB() { // FIXED
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected'); // FIXED
  } catch (error) {
    console.error('MongoDB Connection Failed:', error.message); // FIXED
    process.exit(1);
  }
}
