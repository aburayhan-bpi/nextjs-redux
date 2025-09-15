import { z } from 'zod';
import { UserRole } from '@/types';
import { VALIDATION_MESSAGES } from '@/constants';

// Base schemas
export const emailSchema = z
  .string()
  .min(1, VALIDATION_MESSAGES.REQUIRED)
  .email(VALIDATION_MESSAGES.EMAIL);

export const passwordSchema = z
  .string()
  .min(1, VALIDATION_MESSAGES.REQUIRED)
  .min(8, VALIDATION_MESSAGES.MIN_LENGTH(8))
  .regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
    VALIDATION_MESSAGES.PASSWORD_WEAK
  );

export const nameSchema = z
  .string()
  .min(1, VALIDATION_MESSAGES.REQUIRED)
  .min(2, VALIDATION_MESSAGES.MIN_LENGTH(2))
  .max(50, VALIDATION_MESSAGES.MAX_LENGTH(50));

// Auth schemas
export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, VALIDATION_MESSAGES.REQUIRED),
});

export const signupSchema = z.object({
  firstName: nameSchema,
  lastName: nameSchema,
  email: emailSchema,
  password: passwordSchema,
  confirmPassword: z.string().min(1, VALIDATION_MESSAGES.REQUIRED),
}).refine(
  (data) => data.password === data.confirmPassword,
  {
    message: VALIDATION_MESSAGES.PASSWORDS_MATCH,
    path: ['confirmPassword'],
  }
);

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1, VALIDATION_MESSAGES.REQUIRED),
  password: passwordSchema,
  confirmPassword: z.string().min(1, VALIDATION_MESSAGES.REQUIRED),
}).refine(
  (data) => data.password === data.confirmPassword,
  {
    message: VALIDATION_MESSAGES.PASSWORDS_MATCH,
    path: ['confirmPassword'],
  }
);

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, VALIDATION_MESSAGES.REQUIRED),
  newPassword: passwordSchema,
  confirmPassword: z.string().min(1, VALIDATION_MESSAGES.REQUIRED),
}).refine(
  (data) => data.newPassword === data.confirmPassword,
  {
    message: VALIDATION_MESSAGES.PASSWORDS_MATCH,
    path: ['confirmPassword'],
  }
);

// Profile schemas
export const updateProfileSchema = z.object({
  firstName: nameSchema.optional(),
  lastName: nameSchema.optional(),
  email: emailSchema.optional(),
  avatar: z.string().url().optional(),
});

// User management schemas (for admin)
export const createUserSchema = z.object({
  firstName: nameSchema,
  lastName: nameSchema,
  email: emailSchema,
  password: passwordSchema,
  role: z.nativeEnum(UserRole),
});

export const updateUserSchema = z.object({
  firstName: nameSchema.optional(),
  lastName: nameSchema.optional(),
  email: emailSchema.optional(),
  role: z.nativeEnum(UserRole).optional(),
  isActive: z.boolean().optional(),
});


// Export essential form types
export type LoginFormData = z.infer<typeof loginSchema>;
export type SignupFormData = z.infer<typeof signupSchema>;
export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;
export type UpdateProfileFormData = z.infer<typeof updateProfileSchema>;
