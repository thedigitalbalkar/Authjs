// // Database connection bootstrap for MongoDB.
// import mongoose from 'mongoose'; // FIXED

// // Opens a single Mongoose connection used by the whole API.
// export async function connectDB() { // FIXED
//   try {
//     await mongoose.connect(process.env.MONGO_URI);
//     console.log('MongoDB Connected'); // FIXED
//   } catch (error) {
//     console.error('MongoDB Connection Failed:', error.message); // FIXED
//     process.exit(1);
//   }
// }


// Typescript version ⤵
// Database connection bootstrap for MongoDB.
import mongoose from 'mongoose'; // FIXED

// Opens a single Mongoose connection used by the whole API.
export async function connectDB(): Promise<void> {
  try {
    const MONGO_URI = process.env.MONGO_URI;

    if (!MONGO_URI) {
      throw new Error('MONGO_URI is not defined in environment variables');
    }

    await mongoose.connect(MONGO_URI);

    console.log('MongoDB Connected'); // FIXED
  }
  catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';

    console.error('MongoDB Connection Failed:', message); // FIXED

    process.exit(1);
  }
}
