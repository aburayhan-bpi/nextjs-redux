'use client';

import React from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { signupSchema, type SignupFormData } from '@/lib/validations';
import { useSignupMutation } from '@/lib/api/authApi';
import { useAppDispatch } from '@/hooks/redux';
import { loginSuccess } from '@/lib/store/authSlice';
import { FormField } from './FormField';
import { toast } from 'sonner';
import { TOAST_MESSAGES } from '@/constants';

export function SignupForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [signup, { isLoading }] = useSignupMutation();

  const methods = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (data: SignupFormData) => {
    try {
      const result = await signup(data).unwrap();
      
      dispatch(loginSuccess({
        user: result.user,
        token: result.token,
      }));
      
      toast.success(TOAST_MESSAGES.SUCCESS.SIGNUP);
      router.push('/dashboard');
    } catch (error: any) {
      const message = error?.data?.message || TOAST_MESSAGES.ERROR.SIGNUP;
      toast.error(message);
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="space-y-6"
        noValidate
      >
        <div className="grid grid-cols-2 gap-4">
          <FormField
            name="firstName"
            label="First Name"
            placeholder="John"
            required
          />
          
          <FormField
            name="lastName"
            label="Last Name"
            placeholder="Doe"
            required
          />
        </div>

        <FormField
          name="email"
          label="Email Address"
          type="email"
          placeholder="john@example.com"
          required
        />
        
        <FormField
          name="password"
          label="Password"
          type="password"
          placeholder="Create a strong password"
          required
        />

        <FormField
          name="confirmPassword"
          label="Confirm Password"
          type="password"
          placeholder="Confirm your password"
          required
        />

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-blue-300"
        >
          {isLoading ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Creating account...</span>
            </div>
          ) : (
            'Create Account'
          )}
        </button>
      </form>
    </FormProvider>
  );
}
