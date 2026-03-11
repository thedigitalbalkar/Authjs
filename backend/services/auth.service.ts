// // Auth business logic used by auth controller.
// import { User } from '../models/user.js'; // FIXED
// import { JwtUtil } from '../utils/jwt.util.js'; // FIXED

// export class AuthService {
//   // Validates credentials and returns token payload contract.
//   static async login(inputValue, password) { // FIXED
//     const userInfo = await User.findOne({
//       $or: [
//         { username: inputValue },
//         { email: inputValue }
//       ]
//     });

//     if (!userInfo || userInfo.password !== password) {
//       return {
//         ok: false,
//         status: 401,
//         message: 'Invalid credentials'
//       }; // FIXED
//     }

//     if (userInfo.status !== 'active') {
//       return {
//         ok: false,
//         status: 403,
//         message: 'Account inactive'
//       };
//     }

//     const token = JwtUtil.generateToken(userInfo); // FIXED

//     return {
//       ok: true,
//       token
//     }; // FIXED
//   }
// }


//  TypeScript Version ⤵
// Auth business logic used by auth controller.
import { User } from '../models/user.js'; // FIXED
import { JwtUtil } from '../utils/jwt.util.js'; // FIXED
import bcrypt from 'bcrypt'

type LoginResult = | {
  ok: true;
  token: string;
} | {
  ok: false;
  status: number;
  message: string;
};


export class AuthService {
  // Validates credentials and returns token payload contract.
  static async login(inputValue: string, password: string): Promise<LoginResult> { // FIXED
    const userInfo = await User.findOne({
      $or: [
        { username: inputValue }, 
        { email: inputValue }
      ]
    });

    if (!userInfo) {
      return {
        ok: false,
        status: 401,
        message: 'Invalid credentials'
      }; // FIXED
    }

    const isPasswordValid = await bcrypt.compare(password, userInfo.password)

    if (!isPasswordValid) {
      return {
        ok: false,
        status: 401,
        message: 'Invalid credentials'
      }
    }

    if (userInfo.status !== 'active') {
      return {
        ok: false,
        status: 403,
        message: 'Account inactive'
      };
    }

    const token = JwtUtil.generateToken({
      username: userInfo.username,
      fullName: userInfo.fullName,
      email: userInfo.email,
      role: userInfo.role
    }); // FIXED

    return {
      ok: true,
      token
    }; // FIXED
  }
}
