/**
 * =====================================================
 * AUTH CONTROLLER
 * =====================================================
 */

async function loginUser(req, res) {
  try {
    const { inputValue, password } = req.body;

    if (!inputValue || !password) {
      return res.status(400).json({
        message: "Credentials required"
      });
    }

    return res.status(200).json({
      token,
      message: "Login successful"
    });

  } catch (err) {
    console.error("LOGIN ERROR:", err);
    return res.status(500).json({
      message: "Server error"
    });
  }
}

module.exports = { loginUser };
