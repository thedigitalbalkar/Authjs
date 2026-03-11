// import { User } from '../models/user.js'; // FIXED
// import { Parser } from 'json2csv';

// // Aggregates non-admin users by location.
// export async function getLocationReport(req, res) {
//   try {
//     const report = await User.aggregate([
//       {
//         $match: { role: { $ne: 'admin' } } // FIXED
//       },
//       {
//         $group: {
//           _id: '$location',
//           count: { $sum: 1 }
//         }
//       },
//       {
//         $sort: { count: -1 }
//       }
//     ]);

//     const totalUsers = await User.countDocuments({ role: { $ne: 'admin' } }); // FIXED

//     return res.status(200).json({ data: report, totalUsers });
//   } catch (error) {
//     return res.status(500).json({ message: 'failed to generate report.' });
//   }
// }

// // Exports non-admin user data as CSV.
// export async function exportUsersCSV(req, res) {
//   try {
//     const users = await User.find({ role: { $ne: 'admin' } }).lean(); // FIXED
//     const fields = ['fullName', 'username', 'email', 'location', 'status'];
//     const json2csvParser = new Parser({ fields });
//     const csv = json2csvParser.parse(users);

//     res.header('Content-Type', 'text/csv');
//     res.attachment('users_report.csv');
//     return res.send(csv);
//   } catch (error) {
//     return res.status(500).json({ message: 'failed to export CSV.' });
//   }
// }


// TypeScript Version⤵
import type { Request, Response } from 'express';
import { User } from '../models/user.js'; // FIXED
import { Parser } from 'json2csv';

type LocationRepostRow = {
  _id: string | null;
  count: number;
};

// Aggregates non-admin users by location.
export async function getLocationReport(_req: Request, res: Response): Promise<Response> {
  try {
    const report = await User.aggregate<LocationRepostRow>([
      {
        $match: { role: { $ne: 'admin' } } // FIXED
      },
      {
        $group: {
          _id: '$location',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);

    const totalUsers = await User.countDocuments({ role: { $ne: 'admin' } }); // FIXED

    return res.status(200).json({ data: report, totalUsers });
  } catch (error) {
    return res.status(500).json({ message: 'failed to generate report.' });
  }
}

// Exports non-admin user data as CSV.
export async function exportUsersCSV(_req: Request, res: Response): Promise<Response> {
  try {
    const users = await User.find({ role: { $ne: 'admin' } }).lean(); // FIXED
    
    const fields = ['fullName', 'username', 'email', 'location', 'status'];
    const json2csvParser = new Parser({ fields });
    const csv = json2csvParser.parse(users);

    res.header('Content-Type', 'text/csv');
    res.attachment('users_report.csv');
    return res.send(csv);
  } catch (error) {
    return res.status(500).json({ message: 'failed to export CSV.' });
  }
}
