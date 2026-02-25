// Auth business logic used by auth controller.
import { User } from '../models/user.js'; // FIXED
import { JwtUtil } from '../utils/jwt.util.js'; // FIXED

export class AuthService {
  // Validates credentials and returns token payload contract.
  static async login(inputValue, password) { // FIXED
    const userInfo = await User.findOne({
      $or: [
        { username: inputValue },
        { email: inputValue }
      ]
    });

    if (!userInfo || userInfo.password !== password) {
      return {
        ok: false,
        status: 401,
        message: 'Invalid credentials'
      }; // FIXED
    }

    if (userInfo.status !== 'active') {
      return {
        ok: false,
        status: 403,
        message: 'Account inactive'
      };
    }

    const token = JwtUtil.generateToken(userInfo); // FIXED

    return {
      ok: true,
      token
    }; // FIXED
  }
}
