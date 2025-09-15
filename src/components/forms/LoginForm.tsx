'use client';

import React from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { loginSchema, type LoginFormData } from '@/lib/validations';
import { useLoginMutation } from '@/lib/api/authApi';
import { useAppDispatch } from '@/hooks/redux';
import { loginSuccess } from '@/lib/store/authSlice';
import { FormField } from './FormField';
import { toast } from 'sonner';
import { TOAST_MESSAGES } from '@/constants';

interface LoginFormProps {
  redirectTo?: string;
}

export function LoginForm({ redirectTo = '/dashboard' }: LoginFormProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();

  const methods = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const result = await login(data).unwrap();
      
      dispatch(loginSuccess({
        user: result.user,
        token: result.token,
      }));
      
      toast.success(TOAST_MESSAGES.SUCCESS.LOGIN);
      router.push(redirectTo);
    } catch (error: any) {
      const message = error?.data?.message || TOAST_MESSAGES.ERROR.LOGIN;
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
        <FormField
          name="email"
          label="Email Address"
          type="email"
          placeholder="Enter your email address"
          required
        />
        
        <FormField
          name="password"
          label="Password"
          type="password"
          placeholder="Enter your password"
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
              <span>Signing in...</span>
            </div>
          ) : (
            'Sign In'
          )}
        </button>
      </form>
    </FormProvider>
  );
}
