import React, { useState } from 'react';
import { Building2, Users, Target, TrendingUp, Award, BarChart3, Shield, Zap, CheckCircle, Globe } from 'lucide-react';

const Corporate = () => {
  const [selectedPlan, setSelectedPlan] = useState('professional');

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      price: 99,
      employees: 'Up to 50',
      features: [
        'Basic carbon tracking',
        'Employee dashboard',
        'Monthly reports',
        'Email support',
        'Basic gamification'
      ]
    },
    {
      id: 'professional',
      name: 'Professional',
      price: 299,
      employees: 'Up to 500',
      features: [
        'Advanced analytics',
        'Custom challenges',
        'API integration',
        'Priority support',
        'White-label options',
        'ESG reporting'
      ],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Custom',
      employees: 'Unlimited',
      features: [
        'Full customization',
        'Dedicated support',
        'Advanced integrations',
        'Custom reporting',
        'Compliance tools',
        'Training programs'
      ]
    }
  ];

  const features = [
    {
      icon: Users,
      title: 'Employee Engagement',
      description: 'Gamified sustainability challenges that boost employee participation and environmental awareness',
      color: 'bg-blue-500'
    },
    {
      icon: BarChart3,
      title: 'ESG Reporting',
      description: 'Comprehensive ESG reports with real-time data and compliance-ready documentation',
      color: 'bg-green-500'
    },
    {
      icon: Target,
      title: 'Goal Setting',
      description: 'Set and track corporate sustainability goals with AI-powered recommendations',
      color: 'bg-purple-500'
    },
    {
      icon: Shield,
      title: 'Compliance',
      description: 'Meet regulatory requirements with automated compliance tracking and reporting',
      color: 'bg-orange-500'
    },
    {
      icon: TrendingUp,
      title: 'ROI Tracking',
      description: 'Measure the financial impact of your sustainability initiatives',
      color: 'bg-indigo-500'
    },
    {
      icon: Globe,
      title: 'Global Impact',
      description: 'Track your company\'s environmental impact across all locations and operations',
      color: 'bg-teal-500'
    }
  ];

  const caseStudies = [
    {
      company: 'TechCorp Inc.',
      industry: 'Technology',
      employees: 2500,
      reduction: '35%',
      engagement: '89%',
      description: 'Reduced carbon footprint by 35% in 18 months through employee engagement programs',
      logo: '🏢'
    },
    {
      company: 'GreenManufacturing',
      industry: 'Manufacturing',
      employees: 1200,
      reduction: '42%',
      engagement: '76%',
      description: 'Achieved carbon neutrality through comprehensive tracking and offset programs',
      logo: '🏭'
    },
    {
      company: 'EcoRetail Chain',
      industry: 'Retail',
      employees: 5000,
      reduction: '28%',
      engagement: '92%',
      description: 'Engaged 5000+ employees in sustainability challenges across 200+ locations',
      logo: '🏪'
    }
  ];

  const benefits = [
    {
      icon: Award,
      title: 'Improve ESG Scores',
      description: 'Boost your environmental, social, and governance ratings'
    },
    {
      icon: Users,
      title: 'Increase Employee Satisfaction',
      description: 'Engage employees in meaningful sustainability initiatives'
    },
    {
      icon: TrendingUp,
      title: 'Reduce Operating Costs',
      description: 'Lower energy and resource consumption through optimization'
    },
    {
      icon: Shield,
      title: 'Meet Compliance Requirements',
      description: 'Stay ahead of environmental regulations and standards'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Corporate Sustainability
            <span className="text-green-600"> Solutions</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Engage your workforce in sustainability initiatives with gamified challenges, 
            comprehensive tracking, and ESG reporting tools.
          </p>
        </div>

        {/* Key Benefits */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                <benefit.icon className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-gray-600 text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Platform Features</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Everything you need to build a comprehensive corporate sustainability program
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                <div className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Case Studies */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Success Stories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              See how leading companies are achieving their sustainability goals
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-3">{study.logo}</div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{study.company}</h3>
                    <p className="text-sm text-gray-600">{study.industry} • {study.employees.toLocaleString()} employees</p>
                  </div>
                </div>

                <p className="text-gray-700 mb-4">{study.description}</p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{study.reduction}</div>
                    <div className="text-xs text-gray-600">Carbon Reduction</div>
                  </div>
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{study.engagement}</div>
                    <div className="text-xs text-gray-600">Employee Engagement</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Plans */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Plan</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Flexible pricing options to fit organizations of all sizes
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`bg-white rounded-xl p-8 shadow-sm border-2 transition-all duration-200 ${
                  plan.popular
                    ? 'border-green-500 ring-4 ring-green-100'
                    : selectedPlan === plan.id
                    ? 'border-green-300'
                    : 'border-gray-200 hover:border-green-300'
                }`}
              >
                {plan.popular && (
                  <div className="bg-green-600 text-white px-4 py-1 rounded-full text-sm font-medium text-center mb-4">
                    Most Popular
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="text-4xl font-bold text-gray-900 mb-2">
                    {typeof plan.price === 'number' ? `$${plan.price}` : plan.price}
                    {typeof plan.price === 'number' && <span className="text-lg text-gray-600">/month</span>}
                  </div>
                  <p className="text-gray-600">{plan.employees} employees</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`w-full py-3 rounded-lg font-medium transition-colors ${
                    plan.popular
                      ? 'bg-green-600 text-white hover:bg-green-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {plan.price === 'Custom' ? 'Contact Sales' : 'Start Free Trial'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Workplace?</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join leading companies in creating a more sustainable future while engaging your employees 
            and meeting your ESG goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors font-semibold text-lg">
              Schedule Demo
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-green-600 transition-colors font-semibold text-lg">
              Start Free Trial
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Corporate;