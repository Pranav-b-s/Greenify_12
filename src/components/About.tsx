import React from 'react';
import { CheckCircle, Globe, Users, Zap, Award, Shield, Target, TrendingUp } from 'lucide-react';

const About = () => {
  const achievements = [
    { icon: Globe, value: '50+', label: 'Countries Served' },
    { icon: Users, value: '2.5M+', label: 'Active Users' },
    { icon: Zap, value: '150K', label: 'Tons CO₂ Offset' },
    { icon: CheckCircle, value: '500+', label: 'Verified Projects' }
  ];

  const values = [
    'AI-powered personalized sustainability recommendations',
    'Blockchain-verified carbon offset transparency',
    'Gamified challenges for community engagement',
    'IoT integration for seamless activity tracking',
    'Corporate ESG solutions for businesses',
    'Verified sustainable product marketplace'
  ];

  const milestones =  [
    { year: '2020', title: 'Company Founded', description: 'Started with a vision to democratize sustainability' },
    { year: '2021', title: 'AI Integration', description: 'Launched machine learning recommendation engine' },
    { year: '2022', title: 'Blockchain Launch', description: 'Introduced blockchain-verified carbon offsets' },
    { year: '2023', title: 'Corporate Platform', description: 'Expanded to enterprise sustainability solutions' },
    { year: '2024', title: 'Global Expansion', description: 'Reached 2.5M users across 50+ countries' }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Leading the Future of
                <span className="text-green-600"> Sustainable Technology</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Greenify combines artificial intelligence, IoT technology, and blockchain verification 
                to create the world's most comprehensive sustainability platform. We make environmental 
                impact tracking accessible, accurate, and actionable for everyone.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our platform empowers individuals and businesses to understand their carbon footprint, 
                receive personalized AI recommendations, participate in gamified challenges, and purchase 
                verified carbon offsets with complete transparency.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Platform Features</h3>
              <div className="grid gap-3">
                {values.map((value, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                Global Impact
              </h3>
              <div className="grid grid-cols-2 gap-8">
                {achievements.map((achievement, index) => (
                  <div key={index} className="text-center">
                    <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <achievement.icon className="h-8 w-8 text-green-600" />
                    </div>
                    <div className="text-3xl font-bold text-gray-900 mb-1">
                      {achievement.value}
                    </div>
                    <div className="text-sm text-gray-600">
                      {achievement.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-4">Join the Movement</h3>
              <p className="mb-6 opacity-90">
                Be part of the largest community of sustainability-focused individuals and 
                businesses making a measurable environmental impact.
              </p>
              <button className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Start Your Journey
              </button>
            </div>
          </div>
        </div>

        {/* Technology Highlights */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Technology Innovation</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our cutting-edge technology stack ensures accuracy, transparency, and user engagement
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Target className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">AI Recommendations</h4>
              <p className="text-sm text-gray-600">94% accuracy in personalized sustainability tips</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Blockchain Verified</h4>
              <p className="text-sm text-gray-600">100% transparent carbon offset transactions</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center">
              <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Award className="h-6 w-6 text-purple-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Gamification</h4>
              <p className="text-sm text-gray-600">89% user engagement through challenges</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center">
              <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-6 w-6 text-orange-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Real-time Tracking</h4>
              <p className="text-sm text-gray-600">Live IoT data integration and analysis</p>
            </div>
          </div>
        </div>

        {/* Company Timeline */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Our Journey</h3>
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex items-start space-x-6">
                <div className="bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center font-bold text-sm">
                  {milestone.year}
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">{milestone.title}</h4>
                  <p className="text-gray-600">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;