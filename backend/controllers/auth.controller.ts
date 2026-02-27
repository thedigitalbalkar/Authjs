// import { AuthService } from '../services/auth.service.js'; // FIXED

// // Handles login API response shape and status codes.
// export async function loginUser(req, res) { // FIXED
//   try {
//     const { inputValue, password } = req.body;

//     if (!inputValue || !password) {
//       return res.status(400).json({
//         message: 'Credentials required'
//       });
//     }

//     const result = await AuthService.login(inputValue, password); // FIXED

//     if (!result.ok) {
//       return res.status(result.status).json({
//         message: result.message
//       });
//     }

//     return res.status(200).json({
//       token: result.token,
//       message: 'Login successful'
//     }); // FIXED
//   } catch (err) {
//     console.error('LOGIN ERROR:', err);
//     return res.status(500).json({
//       message: 'Server error'
//     });
//   }
// }


// TypeScript Version⤵
import type { Request, Response } from 'express'; // FIXED
import { AuthService } from '../services/auth.service.js'; // FIXED

type LoginBody = {
  inputValue?: string;
  password?: string;
}

// Handles login API response shape and status codes.
export async function loginUser(req: Request<unknown, unknown, LoginBody>, res: Response): Promise<Response> { // FIXED
  try {
    const { inputValue, password } = req.body;

    if (!inputValue || !password) {
      return res.status(400).json({
        message: 'Credentials required'
      });
    }

    const result = await AuthService.login(inputValue, password); // FIXED

    if (!result.ok) {
      return res.status(result.status).json({
        message: result.message
      });
    }

    return res.status(200).json({
      token: result.token,
      message: 'Login successful'
    }); // FIXED
  } catch (err) {
    console.error('LOGIN ERROR:', err);
    return res.status(500).json({
      message: 'Server error'
    });
  }
}

