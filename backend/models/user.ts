// // User schema/model used by auth, users, and reports APIs.
// import mongoose from 'mongoose'; // FIXED

// const userSchema = new mongoose.Schema({
//   fullName: {
//     type: String,
//     required: true
//   },
//   username: {
//     type: String,
//     required: true,
//     unique: true
//   },
//   location: {
//     type: String,
//     default: 'Unknown' // FIXED
//   },
//   email: {
//     type: String,
//     required: true,
//     unique: true
//   },
//   password: {
//     type: String,
//     required: true
//   },
//   role: {
//     type: String,
//     default: 'user'
//   },
//   status: {
//     type: String,
//     default: 'active'
//   }
// }, { timestamps: true });

// export const User = mongoose.model('user', userSchema); // FIXED


// Typescript version ⤵
// User schema/model used by auth, users, and reports APIs.
import mongoose,{Schema, Document, Model} from 'mongoose'; // FIXED
import type { UserRoleValues } from '../consts/user.const.ts';

export interface IUser extends Document {
  fullName: string;
  username: string;
  location?: string;
  email: string;
  password: string;
  role: UserRoleValues | string;
  status?: "active" | "inactive" | string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser> (
  {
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
  },
}, { timestamps: true }
);

export const User: Model<IUser> = mongoose.model<IUser>('user', userSchema); // FIXED
