// Dashboard page
// Protected page for authenticated users
// Shows user info and quick actions

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Video, Users, Settings, LogOut } from 'lucide-react';

/**
 * Dashboard page
 * Protected route for authenticated users
 * Displays:
 * - User welcome message
 * - Quick action buttons
 * - Recent activity
 */
export default function DashboardPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  // Show loading state
  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center pt-32">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Loading your dashboard...</p>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  // Show dashboard if authenticated
  if (!user) {
    return null;
  }

  /**
   * Handle logout
   * Signs out user and redirects to home
   */
  const handleLogout = async () => {
    try {
      await logout();
      router.push('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <Header />

      {/* Main content */}
      <div className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 pt-32">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome back, {user.displayName || user.email}!
          </h1>
          <p className="text-gray-600">
            Ready to connect with your team? Start a meeting or manage your account.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {/* Start Meeting Card */}
          <Card className="p-6 hover:shadow-lg transition-all duration-300 border border-gray-200 cursor-pointer group">
            <div className="mb-4 p-3 bg-blue-50 rounded-lg w-fit group-hover:bg-blue-100 transition-colors">
              <Video className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Start a Meeting
            </h3>
            <p className="text-gray-600 text-sm mb-4">
              Create a new video conference instantly
            </p>
            <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white">
              Start Meeting
            </Button>
          </Card>

          {/* Schedule Meeting Card */}
          <Card className="p-6 hover:shadow-lg transition-all duration-300 border border-gray-200 cursor-pointer group">
            <div className="mb-4 p-3 bg-purple-50 rounded-lg w-fit group-hover:bg-purple-100 transition-colors">
              <Users className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Schedule Meeting
            </h3>
            <p className="text-gray-600 text-sm mb-4">
              Plan a meeting for later with your team
            </p>
            <Button variant="outline" className="w-full border-gray-300">
              Schedule
            </Button>
          </Card>

          {/* Settings Card */}
          <Card className="p-6 hover:shadow-lg transition-all duration-300 border border-gray-200 cursor-pointer group">
            <div className="mb-4 p-3 bg-green-50 rounded-lg w-fit group-hover:bg-green-100 transition-colors">
              <Settings className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Settings
            </h3>
            <p className="text-gray-600 text-sm mb-4">
              Manage your account and preferences
            </p>
            <Button variant="outline" className="w-full border-gray-300">
              Go to Settings
            </Button>
          </Card>
        </div>

        {/* User Info Section */}
        <Card className="p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Account Information
          </h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600">Email Address</p>
              <p className="text-gray-900 font-medium">{user.email}</p>
            </div>
            {user.displayName && (
              <div>
                <p className="text-sm text-gray-600">Display Name</p>
                <p className="text-gray-900 font-medium">{user.displayName}</p>
              </div>
            )}
            <div className="pt-4 border-t border-gray-200">
              <Button
                onClick={handleLogout}
                className="flex items-center gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 border border-red-200"
                variant="outline"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
