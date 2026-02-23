import user from '../models/user.js';

export class AuthService {

  static async login(username, password) {
    const userInfo = await user.findOne({
      $or: [
        { username: username },
        { email: username }
      ]
    });

    if (!userInfo || userInfo.password !== password) {
      return null
    }

    if (userInfo.status !== "active") {
      return {
        status: 403,
        message: "Account inactive"
      };
    }

  }
}
