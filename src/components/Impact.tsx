import React from 'react';
import { TrendingUp, TreePine, Factory, Home } from 'lucide-react';

const Impact = () => {
  const impactData = [
    {
      category: 'Transportation',
      icon: TrendingUp,
      reduction: '32%',
      description: 'Average reduction in transport emissions',
      color: 'bg-blue-500'
    },
    {
      category: 'Energy',
      icon: Home,
      reduction: '45%',
      description: 'Home energy consumption decrease',
      color: 'bg-orange-500'
    },
    {
      category: 'Reforestation',
      icon: TreePine,
      reduction: '2.3M',
      description: 'Trees planted through our programs',
      color: 'bg-green-500'
    },
    {
      category: 'Industry',
      icon: Factory,
      reduction: '28%',
      description: 'Business carbon footprint reduction',
      color: 'bg-purple-500'
    }
  ];

  return (
    <section id="impact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Real Impact,
            <span className="text-green-600"> Measurable Results</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how our community is making a difference across different sectors and regions
          </p>
        </div>

        {/* Impact Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {impactData.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
            >
              <div className={`${item.color} w-12 h-12 rounded-lg flex items-center justify-center mb-6`}>
                <item.icon className="h-6 w-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {item.reduction}
              </div>
              <div className="text-lg font-semibold text-gray-900 mb-2">
                {item.category}
              </div>
              <div className="text-gray-600 text-sm">
                {item.description}
              </div>
            </div>
          ))}
        </div>

        {/* Progress Visualization */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Track Your Progress
              </h3>
              <p className="text-lg text-gray-600 mb-8">
                Monitor your environmental impact with detailed analytics, 
                set goals, and see how your actions contribute to global sustainability efforts.
              </p>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Carbon Reduction Goal</span>
                    <span className="text-sm font-medium text-green-600">78% Complete</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-green-600 h-3 rounded-full w-3/4 transition-all duration-500"></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Offset Credits Earned</span>
                    <span className="text-sm font-medium text-blue-600">92% Complete</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-blue-600 h-3 rounded-full w-11/12 transition-all duration-500"></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Community Challenges</span>
                    <span className="text-sm font-medium text-purple-600">65% Complete</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-purple-600 h-3 rounded-full w-2/3 transition-all duration-500"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h4 className="text-xl font-semibold text-gray-900 mb-6">This Month's Impact</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div>
                    <div className="text-sm text-gray-600">CO₂ Saved</div>
                    <div className="text-2xl font-bold text-green-600">245 kg</div>
                  </div>
                  <TrendingUp className="h-8 w-8 text-green-600" />
                </div>
                
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div>
                    <div className="text-sm text-gray-600">Trees Planted</div>
                    <div className="text-2xl font-bold text-blue-600">12</div>
                  </div>
                  <TreePine className="h-8 w-8 text-blue-600" />
                </div>
                
                <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                  <div>
                    <div className="text-sm text-gray-600">Energy Saved</div>
                    <div className="text-2xl font-bold text-orange-600">1.2 MWh</div>
                  </div>
                  <Home className="h-8 w-8 text-orange-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;