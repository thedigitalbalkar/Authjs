// // JWT utility for creating auth tokens.
// import jwt from 'jsonwebtoken'; // FIXED

// export class JwtUtil {
//   // Encodes minimal user identity and role into a short-lived token.
//   static generateToken(userInfo) {
//     const token = jwt.sign(
//       {
//         username: userInfo.username,
//         fullName: userInfo.fullName,
//         email: userInfo.email,
//         role: userInfo.role
//       },
//       process.env.JWT_SECRET,
//       { expiresIn: '1h' }
//     );

//     return token; // FIXED
//   }
// }

// Typescript version ⤵

// JWT utility for creating auth tokens.
import jwt from 'jsonwebtoken'; // FIXED
import type { UserRoleValues } from '../consts/user.const.ts';

type TokenPayload = {
  username: string;
  fullName: string;
  email: string;
  role: UserRoleValues | string;
};

export class JwtUtil {
  // Encodes minimal user identity and role into a short-lived token.
  static generateToken(userInfo: TokenPayload): string {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET is not defined in environment variables");
    }

    return jwt.sign(
      {
        username: userInfo.username,
        fullName: userInfo.fullName,
        email: userInfo.email,
        role: userInfo.role
      },
      secret,
      { expiresIn: '1h' }
    );
  }
}
