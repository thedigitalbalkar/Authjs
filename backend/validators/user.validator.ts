import { z } from 'zod'

export const createUserSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required'),
  username: z.string().trim().min(3, 'Username is required'),
  location: z.string().trim().min(1, 'Location is required'),
  email: z.string().trim().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.string().optional(),
  status: z.string().optional(),
})

export const updateUserSchema = z.object({
  status: z.enum(['active', 'inactive']).optional(),
  location: z.string().trim().min(1).optional(),
})
