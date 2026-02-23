import jwt from 'jsonwebtoken'; // FIXED

export class JwtUtil {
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
