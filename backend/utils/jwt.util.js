export class JtUtil {

  static generateToken(userInfo) {
    const token = jwt.sign(
      {
        username: userInfo.username,
        fullName: userInfo.fullName,
        email: userInfo.email,
        role: userInfo.role
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );
  }
}
