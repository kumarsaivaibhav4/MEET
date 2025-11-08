// Login page
// Displays login form for existing users
// Redirects to dashboard on successful login

import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { LoginForm } from '@/components/auth/login-form';

/**
 * Login page
 * Displays:
 * - Header navigation
 * - Centered login form
 * - Footer
 */
export default function LoginPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 flex flex-col">
      {/* Fixed header */}
      <Header />

      {/* Main content - centered login form */}
      <div className="flex-1 flex items-center justify-center px-4 py-20 pt-32">
        <LoginForm />
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
