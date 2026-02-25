// JWT utility for creating auth tokens.
import jwt from 'jsonwebtoken'; // FIXED

export class JwtUtil {
  // Encodes minimal user identity and role into a short-lived token.
  static generateToken(userInfo) {
    const token = jwt.sign(
      {
        username: userInfo.username,
        fullName: userInfo.fullName,
        email: userInfo.email,
        role: userInfo.role
      },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    return token; // FIXED
  }
}
