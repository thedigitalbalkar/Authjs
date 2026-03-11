import { z } from 'zod'

export const loginSchema = z.object({
  inputValue: z.string().trim().min(1, 'Username/email is required'),
  password: z.string().min(1, 'Password is required'),
})

