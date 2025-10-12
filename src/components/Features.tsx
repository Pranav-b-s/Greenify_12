import React from 'react';
import { BarChart3, Leaf, Users, Target, Smartphone, Award, Brain, Shield, Zap, Globe, ShoppingBag, Trophy } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: BarChart3,
      title: 'AI-Powered Tracking',
      description: 'Advanced carbon footprint tracking with IoT integration and machine learning insights.',
      color: 'bg-blue-500',
      details: ['Real-time data sync', 'Google Fit/Apple Health integration', 'Automated activity detection']
    },
    {
      icon: Brain,
      title: 'Smart Recommendations',
      description: 'Personalized AI recommendations based on your lifestyle and environmental impact.',
      color: 'bg-purple-500',
      details: ['Machine learning analysis', 'Behavioral pattern recognition', 'Custom action plans']
    },
    {
      icon: ShoppingBag,
      title: 'Green Store',
      description: 'Curated marketplace of sustainable products with verified environmental scores.',
      color: 'bg-green-500',
      details: ['Sustainability scoring', 'Group buying discounts', 'Carbon-neutral shipping']
    },
    {
      icon: Trophy,
      title: 'Gamified Challenges',
      description: 'Engaging sustainability challenges with rewards, leaderboards, and community competition.',
      color: 'bg-orange-500',
      details: ['Weekly challenges', 'Point system', 'Achievement badges']
    },
    {
      icon: Shield,
      title: 'Blockchain Verification',
      description: 'Transparent carbon offset verification using blockchain technology for trust and accountability.',
      color: 'bg-indigo-500',
      details: ['Immutable records', 'Smart contracts', 'Verified certificates']
    },
    {
      icon: Users,
      title: 'Corporate Solutions',
      description: 'Enterprise-grade tools for employee engagement and ESG reporting.',
      color: 'bg-teal-500',
      details: ['Team challenges', 'ESG dashboards', 'Compliance reporting']
    }
  ];

  const stats = [
    { label: 'Active Users', value: '2.5M+', icon: Users },
    { label: 'CO₂ Offset', value: '150K tons', icon: Leaf },
    { label: 'AI Accuracy', value: '94%', icon: Brain },
    { label: 'Countries', value: '50+', icon: Globe }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Advanced Sustainability
            <span className="text-green-600"> Platform</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive tools powered by AI, IoT, and blockchain technology to help you track, 
            reduce, and offset your environmental impact.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="h-8 w-8 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl border border-gray-100 hover:border-green-200 hover:shadow-xl transition-all duration-300 bg-white"
            >
              <div className={`${feature.color} w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                {feature.description}
              </p>
              <ul className="space-y-2">
                {feature.details.map((detail, detailIndex) => (
                  <li key={detailIndex} className="flex items-center text-sm text-gray-500">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3"></div>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Technology Stack */}
        <div className="mt-20 bg-gradient-to-r from-gray-50 to-green-50 rounded-2xl p-12">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Powered by Advanced Technology</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our platform leverages cutting-edge technologies to provide accurate, 
              transparent, and actionable sustainability insights.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Artificial Intelligence</h4>
              <p className="text-sm text-gray-600">Machine learning algorithms for personalized recommendations</p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">IoT Integration</h4>
              <p className="text-sm text-gray-600">Seamless data sync with smart devices and health apps</p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-purple-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Blockchain</h4>
              <p className="text-sm text-gray-600">Transparent and verifiable carbon offset transactions</p>
            </div>

            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-orange-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Real-time Analytics</h4>
              <p className="text-sm text-gray-600">Live tracking and instant impact calculations</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;