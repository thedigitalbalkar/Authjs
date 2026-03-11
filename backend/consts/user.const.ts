// // Role constants used across middleware/controllers.
// export const UserRole = {
//   Admin: 'admin', // FIXED
//   User: 'user' // FIXED
// };

// Role constants used across middleware/controllers.
export const UserRole = {
  Admin: 'admin', // FIXED
  User: 'user' // FIXED
} as const;

export type UserRoleValues = typeof UserRole[keyof typeof UserRole]; // FIXED
