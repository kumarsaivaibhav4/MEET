// Pricing section component
// Displays three pricing tiers with features and CTA buttons
// Highlights the most popular plan

'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Check } from 'lucide-react';
import Link from 'next/link';

/**
 * Pricing tier interface
 * Defines structure for each pricing plan
 */
interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

/**
 * Pricing component
 * Displays three pricing tiers: Starter, Professional, and Enterprise
 * Highlights the Professional tier as the most popular option
 */
export function Pricing() {
  // Array of pricing tiers
  // Each tier includes name, price, description, features, and CTA text
  const tiers: PricingTier[] = [
    {
      name: 'Starter',
      price: 'Free',
      description: 'Perfect for individuals and small teams',
      features: [
        'Up to 100 participants',
        '45-minute group meetings',
        'Screen sharing',
        'Chat and messaging',
        'Mobile app access',
        'Basic analytics',
      ],
      cta: 'Get Started',
    },
    {
      name: 'Professional',
      price: '$12.99',
      description: 'Ideal for growing teams and businesses',
      features: [
        'Up to 300 participants',
        'Unlimited meeting duration',
        'Advanced screen sharing',
        'Recording and transcription',
        'Priority support',
        'Advanced analytics',
        'Custom branding',
        'API access',
      ],
      cta: 'Start Free Trial',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large organizations with custom needs',
      features: [
        'Unlimited participants',
        'Unlimited meetings',
        'Dedicated account manager',
        'Custom integrations',
        'SSO and advanced security',
        'SLA guarantee',
        'On-premise deployment',
        'Custom development',
      ],
      cta: 'Contact Sales',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the perfect plan for your team. No hidden fees, cancel anytime.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <Card
              key={index}
              className={`relative p-8 transition-all duration-300 ${
                tier.popular
                  ? 'border-2 border-blue-600 shadow-2xl scale-105 md:scale-100'
                  : 'border border-gray-200 hover:border-gray-300'
              }`}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan Name */}
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {tier.name}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm mb-6">
                {tier.description}
              </p>

              {/* Price */}
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">
                  {tier.price}
                </span>
                {tier.price !== 'Custom' && (
                  <span className="text-gray-600 ml-2">/month</span>
                )}
              </div>

              {/* CTA Button */}
              <Link href="/signup" className="w-full mb-8">
                <Button
                  className={`w-full py-2.5 font-semibold rounded-lg transition-all duration-200 ${
                    tier.popular
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white'
                      : 'border-2 border-gray-300 hover:border-gray-400 text-gray-900 bg-white hover:bg-gray-50'
                  }`}
                >
                  {tier.cta}
                </Button>
              </Link>

              {/* Features List */}
              <div className="space-y-4">
                <p className="text-sm font-semibold text-gray-900">
                  What's included:
                </p>
                {tier.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* FAQ Link */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Have questions about our plans?
          </p>
          <Link href="#contact" className="text-blue-600 hover:text-blue-700 font-semibold">
            View FAQ →
          </Link>
        </div>
      </div>
    </section>
  );
}
