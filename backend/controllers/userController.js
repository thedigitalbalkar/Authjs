import { User } from '../models/user.js'; // FIXED

export async function createUser(req, res) { // FIXED
  try {
    const { username, email } = req.body;

    const exists = await User.findOne({
      $or: [{ email }, { username }]
    });

    if (exists) {
      return res.status(409).json({
        message: 'User already exists'
      });
    }

    const newUser = await User.create(req.body);

    return res.status(201).json({
      data: newUser,
      userCount: await User.countDocuments(),
      message: 'User created successfully'
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: 'Server error while creating user'
    });
  }
}

export async function getUsers(req, res) { // FIXED
  try {
    const users = await User.find();

    return res.status(200).json({
      data: users,
      userCount: users.length,
      message: 'Users fetched successfully'
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: 'Server error'
    });
  }
}

export async function updateUser(req, res) { // FIXED
  try {
    const { id } = req.params;

    const updatedUser = await User.findByIdAndUpdate(
      id,
      req.body,
      { returnDocument: 'after' }
    );

    if (!updatedUser) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    return res.status(200).json({
      data: updatedUser,
      message: 'User updated successfully'
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: 'Server error'
    });
  }
}
