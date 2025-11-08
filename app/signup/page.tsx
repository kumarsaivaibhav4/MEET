// Signup page
// Displays signup form for new users
// Redirects to dashboard on successful registration

import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { SignupForm } from '@/components/auth/signup-form';

/**
 * Signup page
 * Displays:
 * - Header navigation
 * - Centered signup form
 * - Footer
 */
export default function SignupPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 flex flex-col">
      {/* Fixed header */}
      <Header />

      {/* Main content - centered signup form */}
      <div className="flex-1 flex items-center justify-center px-4 py-20 pt-32">
        <SignupForm />
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
