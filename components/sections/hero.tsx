// Hero section component
// Main landing page hero with compelling headline, subheadline, and CTA buttons
// Inspired by Nike's minimalist design with gradient accents

'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import Image from 'next/image';

/**
 * Hero component
 * Displays the main hero section with:
 * - Compelling headline and subheadline
 * - Primary and secondary CTA buttons
 * - Gradient background inspired by Nike design
 * - Professional typography and spacing
 */
export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      {/* Decorative gradient blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-200 to-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />

      {/* Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-gray-200 shadow-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-gray-700">Now Live - Join 10,000+ Teams</span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900 leading-tight">
                Connect. Collaborate.
                <span className="block bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  Conquer.
                </span>
              </h1>
              
              {/* Subheadline */}
              <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                Experience the future of video conferencing. Crystal-clear HD video, lightning-fast connections, and enterprise-grade security—all in one platform.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/signup">
                <Button className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2">
                  Get Started Free
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              
              <Link href="#features">
                <Button variant="outline" className="w-full sm:w-auto px-8 py-3 border-2 border-gray-300 hover:border-gray-400 text-gray-900 font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2">
                  <Play className="w-4 h-4" />
                  Watch Demo
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-4">Trusted by leading companies</p>
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">99.9%</p>
                  <p className="text-xs text-gray-600">Uptime</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">256-bit</p>
                  <p className="text-xs text-gray-600">Encryption</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">24/7</p>
                  <p className="text-xs text-gray-600">Support</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative hidden md:block">
            <div className="relative w-full aspect-square">
              {/* Gradient circle background */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-3xl opacity-10 blur-2xl" />
              
              {/* Logo showcase */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-64 h-64">
                  <Image
                    src="/images/logo.png"
                    alt="VidConnect Logo"
                    fill
                    className="object-contain drop-shadow-2xl"
                    priority
                  />
                </div>
              </div>

              {/* Floating cards */}
              <div className="absolute top-8 right-8 bg-white rounded-2xl p-6 shadow-xl border border-gray-100 max-w-xs">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <span className="text-sm font-semibold text-gray-900">HD Video Quality</span>
                </div>
                <p className="text-sm text-gray-600">1080p resolution with adaptive bitrate</p>
              </div>

              <div className="absolute bottom-8 left-8 bg-white rounded-2xl p-6 shadow-xl border border-gray-100 max-w-xs">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full" />
                  <span className="text-sm font-semibold text-gray-900">Secure & Private</span>
                </div>
                <p className="text-sm text-gray-600">End-to-end encryption for all calls</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
