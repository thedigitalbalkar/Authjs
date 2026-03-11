// import { User } from '../models/user.js'; // FIXED

// // Creates a new user after duplicate checks.
// export async function createUser(req, res) { // FIXED
//   try {
//     const { username, email } = req.body;

//     const exists = await User.findOne({
//       $or: [{ email }, { username }]
//     });

//     if (exists) {
//       return res.status(409).json({
//         message: 'User already exists'
//       });
//     }

//     const newUser = await User.create(req.body);

//     return res.status(201).json({
//       data: newUser,
//       userCount: await User.countDocuments({ role: { $ne: 'admin' } }), // FIXED
//       message: 'User created successfully'
//     });
//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({
//       message: 'Server error while creating user'
//     });
//   }
// }

// // Returns paginated non-admin users for admin dashboard.
// export async function getUsers(req, res) { // FIXED
//   try {
//     const page = parseInt(req.query.page) || 1;
//     const limit = parseInt(req.query.limit) || 10;

//     const skip = (page - 1) * limit;
//     const userFilter = { role: { $ne: 'admin' } }; // FIXED

//     const totalUsers = await User.countDocuments(userFilter); // FIXED

//     const users = await User.find(userFilter) // FIXED
//       .skip(skip)
//       .limit(limit)
//       .sort({ createdAt: -1 });

//     return res.status(200).json({
//       data: users,
//       totalUsers,
//       totalPages: Math.ceil(totalUsers / limit),
//       currentPage: page,
//     });
//   } catch (err) {
//     return res.status(500).json({
//       message: 'Server error'
//     });
//   }
// }

// // Updates a single user by id.
// export async function updateUser(req, res) { // FIXED
//   try {
//     const { id } = req.params;

//     const updatedUser = await User.findByIdAndUpdate(
//       id,
//       req.body,
//       { returnDocument: 'after' }
//     );

//     if (!updatedUser) {
//       return res.status(404).json({
//         message: 'User not found'
//       });
//     }

//     return res.status(200).json({
//       data: updatedUser,
//       message: 'User updated successfully'
//     });
//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({
//       message: 'Server error'
//     });
//   }
// }


// TypeScript Version⤵
import type { Request, Response } from 'express';
import { User } from '../models/user.js'; // FIXED
import bcrypt from 'bcrypt'
import { createUserSchema, updateUserSchema } from '../validators/user.validator.js'


type CreateUserBody = {
  fullName: string;
  username?: string;
  location?: string;
  email?: string;
  password?: string;
  role?: string;
  status?: string;
};

type UpdateUserBody = Partial<CreateUserBody>;

type UsersQuery = {
  page?: string;
  limit?: string;
}


// Creates a new user after duplicate checks.
export async function createUser(req: Request<unknown, unknown, CreateUserBody>, res: Response): Promise<Response> { // FIXED

  const parsed = createUserSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({ message: parsed.error.issues[0]?.message || 'Invalid input' })
  }
  const { username, email, password } = parsed.data


  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        message: 'Username, email and password are required'
      });
    }

    const exists = await User.findOne({
      $or: [{ email }, { username }]
    });

    if (exists) {
      return res.status(409).json({
        message: 'User already exists'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const newUser = await User.create({
      ...req.body,
      password: hashedPassword,
    })

    if (!password) {
      return res.status(400).json({ message: 'Password is required' })
    }

    return res.status(201).json({
      data: newUser,
      userCount: await User.countDocuments({ role: { $ne: 'admin' } }), // FIXED
      message: 'User created successfully'
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: 'Server error while creating user'
    });
  }
}

// Returns paginated non-admin users for admin dashboard.
export async function getUsers(req: Request<unknown, unknown, unknown, UsersQuery>, res: Response): Promise<Response> { // FIXED
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const userFilter = { role: { $ne: 'admin' } }; // FIXED

    const totalUsers = await User.countDocuments(userFilter); // FIXED
    const users = await User.find(userFilter) // FIXED
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    return res.status(200).json({
      data: users,
      totalUsers,
      totalPages: Math.ceil(totalUsers / limit),
      currentPage: page,
    });
  } catch {
    return res.status(500).json({
      message: 'Server error'
    });
  }
}

// Updates a single user by id.
export async function updateUser(req: Request<{ id: string }, unknown, UpdateUserBody>, res: Response): Promise<Response> {

  const parsed = updateUserSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({ message: parsed.error.issues[0]?.message || 'Invalid input' })
  }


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

