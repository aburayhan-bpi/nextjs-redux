import Link from 'next/link';
import { Suspense } from 'react';
import { LoginForm } from '@/components/forms/LoginForm';
import { APP_CONFIG } from '@/constants';

interface SignInPageProps {
  searchParams: { redirect?: string };
}

function SignInContent({ searchParams }: SignInPageProps) {
  const redirectTo = searchParams.redirect || '/dashboard';
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-purple-600">
              <span className="text-white font-bold text-xl">N</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{APP_CONFIG.NAME}</h1>
          <p className="text-gray-600">Welcome back! Please sign in to continue</p>
        </div>
        
        {/* Form Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 p-8">
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-900">Sign In</h2>
              <p className="text-gray-600 mt-2">Enter your credentials to access your account</p>
            </div>
            
            <LoginForm redirectTo={redirectTo} />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-gray-600">
            Don&apos;t have an account?{' '}
            <Link 
              href="/auth/signup" 
              className="font-semibold text-blue-600 hover:text-blue-700 transition-colors duration-200"
            >
              Sign up for free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function SignInPage(props: SignInPageProps) {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div>Loading...</div>
      </div>
    }>
      <SignInContent {...props} />
    </Suspense>
  );
}
