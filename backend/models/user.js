// User schema/model used by auth, users, and reports APIs.
import mongoose from 'mongoose'; // FIXED

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true
  },
  username: {
    type: String,
    required: true,
    unique: true
  },
  location: {
    type: String,
    default: 'Unknown' // FIXED
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    default: 'user'
  },
  status: {
    type: String,
    default: 'active'
  }
}, { timestamps: true });

export const User = mongoose.model('user', userSchema); // FIXED
