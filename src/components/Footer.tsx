import React from 'react';
import { Leaf, Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Smartphone, Shield, Award, Zap } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    product: [
      { name: 'Carbon Tracking', href: '/dashboard' },
      { name: 'AI Recommendations', href: '/ai-tips' },
      { name: 'Green Store', href: '/store' },
      { name: 'Challenges', href: '/challenges' },
      { name: 'Carbon Offsets', href: '/offset' },
      { name: 'Mobile App', href: '#' }
    ],
    company: [
      { name: 'About Us', href: '#about' },
      { name: 'Careers', href: '#' },
      { name: 'Press', href: '#' },
      { name: 'Blog', href: '#' },
      { name: 'Investors', href: '#' },
      { name: 'Partnerships', href: '#' }
    ],
    solutions: [
      { name: 'Corporate ESG', href: '/corporate' },
      { name: 'API Access', href: '#' },
      { name: 'White Label', href: '#' },
      { name: 'Consulting', href: '#' },
      { name: 'Training', href: '#' },
      { name: 'Certification', href: '#' }
    ],
    resources: [
      { name: 'Help Center', href: '#' },
      { name: 'Documentation', href: '#' },
      { name: 'Sustainability Guide', href: '#' },
      { name: 'Case Studies', href: '#' },
      { name: 'Webinars', href: '#' },
      { name: 'Research', href: '#' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
      { name: 'GDPR Compliance', href: '#' },
      { name: 'Security', href: '#' },
      { name: 'Accessibility', href: '#' }
    ]
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Youtube, href: '#', label: 'YouTube' }
  ];

  const certifications = [
    { icon: Shield, label: 'SOC 2 Certified' },
    { icon: Award, label: 'B Corp Certified' },
    { icon: Leaf, label: 'Carbon Neutral' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-2 rounded-lg">
                <Leaf className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold">Greenify</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              The world's most advanced sustainability platform. Track, reduce, and offset your 
              carbon footprint with AI-powered insights, blockchain verification, and gamified challenges.
            </p>
            
            {/* App Download */}
            <div className="mb-6">
              <p className="text-sm font-medium mb-3">Download Our App</p>
              <div className="flex space-x-3">
                <button className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors flex items-center space-x-2">
                  <Smartphone className="h-5 w-5" />
                  <span className="text-sm">iOS App</span>
                </button>
                <button className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors flex items-center space-x-2">
                  <Smartphone className="h-5 w-5" />
                  <span className="text-sm">Android</span>
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="bg-gray-800 p-2 rounded-lg hover:bg-green-600 transition-colors"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Product</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Solutions</h3>
            <ul className="space-y-3">
              {footerLinks.solutions.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-3 mb-6">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            
            <h4 className="font-semibold mb-3">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.legal.slice(0, 3).map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors text-xs">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-xl font-semibold mb-2">Stay Updated on Sustainability</h3>
              <p className="text-gray-400">
                Get the latest sustainability tips, platform updates, and environmental insights delivered to your inbox.
              </p>
            </div>
            <div className="flex space-x-4">
              <div className="flex-1">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white placeholder-gray-400"
                />
              </div>
              <button className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-200 flex items-center font-medium">
                <Mail className="h-5 w-5 mr-2" />
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div>
              <h4 className="font-semibold mb-3">Certifications & Compliance</h4>
              <div className="flex items-center space-x-6">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center space-x-2 text-sm text-gray-400">
                    <cert.icon className="h-4 w-4" />
                    <span>{cert.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400 mb-1">Verified Carbon Offsets</div>
              <div className="text-lg font-semibold text-green-400">150,000+ tons CO₂</div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2024 Greenify Technologies Inc. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span className="flex items-center">
                <Leaf className="h-4 w-4 mr-1 text-green-500" />
                Carbon Neutral Website
              </span>
              <span>•</span>
              <span>Powered by 100% Renewable Energy</span>
              <span>•</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;