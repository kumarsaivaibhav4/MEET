// Features section component
// Showcases key features of VidConnect platform
// Uses card layout with icons and descriptions

'use client';

import { Card } from '@/components/ui/card';
import { 
  Video, 
  Shield, 
  Users, 
  Zap, 
  BarChart3, 
  Globe,
  Lock,
  Smartphone
} from 'lucide-react';

/**
 * Feature item interface
 * Defines structure for each feature card
 */
interface FeatureItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

/**
 * Features component
 * Displays 8 key features in a responsive grid
 * Each feature has an icon, title, and description
 */
export function Features() {
  // Array of features to display
  // Each feature includes an icon, title, and description
  const features: FeatureItem[] = [
    {
      icon: <Video className="w-8 h-8 text-blue-600" />,
      title: 'Crystal Clear Video',
      description: 'Experience 1080p HD video with adaptive bitrate technology for smooth calls on any connection.',
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-600" />,
      title: 'Enterprise Security',
      description: 'Military-grade 256-bit encryption ensures your conversations remain completely private and secure.',
    },
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: 'Team Collaboration',
      description: 'Host meetings with up to 500 participants with screen sharing, recording, and real-time chat.',
    },
    {
      icon: <Zap className="w-8 h-8 text-blue-600" />,
      title: 'Lightning Fast',
      description: 'Sub-100ms latency with global CDN ensures real-time communication without delays.',
    },
    {
      icon: <BarChart3 className="w-8 h-8 text-blue-600" />,
      title: 'Analytics Dashboard',
      description: 'Track call quality, participant engagement, and meeting insights with detailed analytics.',
    },
    {
      icon: <Globe className="w-8 h-8 text-blue-600" />,
      title: 'Global Reach',
      description: 'Connect with teams worldwide with servers in 150+ countries for optimal performance.',
    },
    {
      icon: <Lock className="w-8 h-8 text-blue-600" />,
      title: 'Data Privacy',
      description: 'GDPR and HIPAA compliant with zero-knowledge architecture for maximum data protection.',
    },
    {
      icon: <Smartphone className="w-8 h-8 text-blue-600" />,
      title: 'Mobile Ready',
      description: 'Native iOS and Android apps with full feature parity for seamless mobile conferencing.',
    },
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Powerful Features for Modern Teams
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need for seamless video conferencing, collaboration, and team communication.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-blue-300 group cursor-pointer"
            >
              {/* Icon Container */}
              <div className="mb-4 p-3 bg-blue-50 rounded-lg w-fit group-hover:bg-blue-100 transition-colors">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
