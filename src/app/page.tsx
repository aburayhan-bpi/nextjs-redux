import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/Button';
import { APP_CONFIG } from '@/constants';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative px-6 py-24 sm:py-32 lg:px-8">
          <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
            <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-blue-600 to-purple-600 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
          </div>
          
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-7xl bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
              {APP_CONFIG.NAME}
            </h1>
            <p className="mt-8 text-xl leading-8 text-gray-600 max-w-3xl mx-auto">
              A professional Next.js starter template with Redux Toolkit, RTK Query, TypeScript, and modern authentication. 
              Build faster with best practices built-in.
            </p>
            <div className="mt-12 flex items-center justify-center gap-x-6">
              <Link href="/auth/signup">
                <Button className="rounded-full px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Get Started
                </Button>
              </Link>
              <Link href="/auth/signin" className="text-lg font-semibold leading-6 text-gray-900 hover:text-blue-600 transition-colors">
                Sign In <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          
          <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]">
            <div className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-purple-600 to-blue-600 opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"></div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 sm:py-32 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                Everything you need
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Built with modern tools and best practices for scalable applications
              </p>
            </div>
            
            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
              <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                <div className="group relative bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <dt className="flex items-center text-lg font-semibold leading-7 text-gray-900">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600 text-white mr-4">
                      ⚡
                    </div>
                    Next.js 14
                  </dt>
                  <dd className="mt-4 text-base leading-7 text-gray-600">
                    Latest Next.js with App Router, Server Components, and optimized performance
                  </dd>
                </div>
                
                <div className="group relative bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <dt className="flex items-center text-lg font-semibold leading-7 text-gray-900">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-600 text-white mr-4">
                      🔄
                    </div>
                    Redux Toolkit
                  </dt>
                  <dd className="mt-4 text-base leading-7 text-gray-600">
                    State management with RTK Query for efficient data fetching and caching
                  </dd>
                </div>
                
                <div className="group relative bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-2xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <dt className="flex items-center text-lg font-semibold leading-7 text-gray-900">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-600 text-white mr-4">
                      🔒
                    </div>
                    Authentication
                  </dt>
                  <dd className="mt-4 text-base leading-7 text-gray-600">
                    Complete auth system with JWT, role-based access, and route protection
                  </dd>
                </div>
                
                <div className="group relative bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-2xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <dt className="flex items-center text-lg font-semibold leading-7 text-gray-900">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-600 text-white mr-4">
                      📝
                    </div>
                    Form Validation
                  </dt>
                  <dd className="mt-4 text-base leading-7 text-gray-600">
                    React Hook Form with Zod validation for type-safe form handling
                  </dd>
                </div>
                
                <div className="group relative bg-gradient-to-br from-cyan-50 to-blue-50 p-8 rounded-2xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <dt className="flex items-center text-lg font-semibold leading-7 text-gray-900">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-600 text-white mr-4">
                      🎨
                    </div>
                    Tailwind CSS
                  </dt>
                  <dd className="mt-4 text-base leading-7 text-gray-600">
                    Beautiful, responsive UI components with modern design system
                  </dd>
                </div>
                
                <div className="group relative bg-gradient-to-br from-indigo-50 to-purple-50 p-8 rounded-2xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <dt className="flex items-center text-lg font-semibold leading-7 text-gray-900">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-600 text-white mr-4">
                      🛡️
                    </div>
                    TypeScript
                  </dt>
                  <dd className="mt-4 text-base leading-7 text-gray-600">
                    Full type safety with comprehensive TypeScript integration
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative isolate bg-gradient-to-b from-white to-gray-50 px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Ready to start building?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-600">
              Join thousands of developers using our starter template to build amazing applications.
            </p>
            <div className="mt-10">
              <Link href="/auth/signup">
                <Button className="rounded-full px-10 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Create Your Account
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="text-center">
            <p className="text-sm leading-5 text-gray-400">
              &copy; 2024 {APP_CONFIG.NAME}. Built with ❤️ using Next.js and modern web technologies.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
