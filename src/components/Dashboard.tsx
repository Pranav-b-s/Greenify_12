import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Calendar, TrendingDown, TrendingUp, Zap, Car, Home, Plane, ShoppingBag, Target, Award, Leaf, Globe, User, Plus } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCarbonActivities, useAIRecommendations } from '../hooks/useSupabaseData';

const Dashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [showAddActivity, setShowAddActivity] = useState(false);
  const [newActivity, setNewActivity] = useState({
    activity_type: 'transport',
    description: '',
    carbon_amount: 0
  });

  const { user, profile } = useAuth();
  const { activities, loading: activitiesLoading, addActivity } = useCarbonActivities();
  const { recommendations, loading: recommendationsLoading } = useAIRecommendations();

  // Calculate carbon data from real activities
  const carbonData = React.useMemo(() => {
    if (!activities.length) {
      // Default demo data if no activities
      return [
        { name: 'Jan', transport: 2.4, energy: 1.8, consumption: 1.2, total: 5.4 },
        { name: 'Feb', transport: 2.1, energy: 1.6, consumption: 1.0, total: 4.7 },
        { name: 'Mar', transport: 1.9, energy: 1.4, consumption: 0.9, total: 4.2 },
        { name: 'Apr', transport: 1.7, energy: 1.2, consumption: 0.8, total: 3.7 },
        { name: 'May', transport: 1.5, energy: 1.0, consumption: 0.7, total: 3.2 },
        { name: 'Jun', transport: 1.3, energy: 0.9, consumption: 0.6, total: 2.8 }
      ];
    }

    // Group activities by month and type
    const monthlyData = {};
    activities.forEach(activity => {
      const month = new Date(activity.date).toLocaleDateString('en', { month: 'short' });
      if (!monthlyData[month]) {
        monthlyData[month] = { name: month, transport: 0, energy: 0, consumption: 0, travel: 0, total: 0 };
      }
      monthlyData[month][activity.activity_type] += parseFloat(activity.carbon_amount);
      monthlyData[month].total += parseFloat(activity.carbon_amount);
    });

    return Object.values(monthlyData);
  }, [activities]);

  const categoryData = React.useMemo(() => {
    if (!activities.length) {
      return [
        { name: 'Transport', value: 45, color: '#3B82F6' },
        { name: 'Energy', value: 30, color: '#10B981' },
        { name: 'Consumption', value: 20, color: '#F59E0B' },
        { name: 'Other', value: 5, color: '#8B5CF6' }
      ];
    }

    const totals = activities.reduce((acc, activity) => {
      acc[activity.activity_type] = (acc[activity.activity_type] || 0) + parseFloat(activity.carbon_amount);
      return acc;
    }, {});

    const total = Object.values(totals).reduce((sum, val) => sum + val, 0);
    
    return Object.entries(totals).map(([type, value], index) => ({
      name: type.charAt(0).toUpperCase() + type.slice(1),
      value: Math.round((value / total) * 100),
      color: ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6'][index]
    }));
  }, [activities]);

  const handleAddActivity = async (e) => {
    e.preventDefault();
    if (!newActivity.description || !newActivity.carbon_amount) return;

    const { error } = await addActivity(newActivity);
    if (!error) {
      setNewActivity({ activity_type: 'transport', description: '', carbon_amount: 0 });
      setShowAddActivity(false);
    }
  };

  const totalCarbonFootprint = React.useMemo(() => {
    return activities.reduce((sum, activity) => sum + parseFloat(activity.carbon_amount), 0);
  }, [activities]);

  const achievements = [
    { icon: Target, title: 'Carbon Reducer', description: '30% reduction achieved', unlocked: totalCarbonFootprint < 10 },
    { icon: Leaf, title: 'Green Warrior', description: 'Complete 10 challenges', unlocked: true },
    { icon: Globe, title: 'Planet Protector', description: 'Offset 1 ton CO₂', unlocked: false },
    { icon: Award, title: 'Sustainability Champion', description: 'Top 10% this month', unlocked: false }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Carbon Dashboard</h1>
              <p className="text-gray-600 mt-2">
                {user ? `Welcome back, ${profile?.full_name || 'User'}! Track your environmental impact in real-time` : 'Demo dashboard - Sign up to track your personal data'}
              </p>
            </div>
            <div className="mt-4 lg:mt-0 flex items-center space-x-4">
              {!user && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-2 flex items-center">
                  <User className="h-4 w-4 text-blue-600 mr-2" />
                  <span className="text-sm text-blue-800">Demo Mode - Sign up to save your data</span>
                </div>
              )}
              <div className="flex items-center bg-white rounded-lg border border-gray-200 p-1">
                {['week', 'month', 'year'].map((period) => (
                  <button
                    key={period}
                    onClick={() => setSelectedPeriod(period)}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                      selectedPeriod === period
                        ? 'bg-green-600 text-white'
                        : 'text-gray-600 hover:text-green-600'
                    }`}
                  >
                    {period.charAt(0).toUpperCase() + period.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Carbon Footprint</p>
                <p className="text-3xl font-bold text-gray-900">{totalCarbonFootprint.toFixed(1)}t</p>
                <div className="flex items-center mt-2">
                  <TrendingDown className="h-4 w-4 text-green-600 mr-1" />
                  <span className="text-sm text-green-600 font-medium">-23% from last month</span>
                </div>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <Globe className="h-8 w-8 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Green Points</p>
                <p className="text-3xl font-bold text-gray-900">{profile?.total_points || 0}</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="h-4 w-4 text-blue-600 mr-1" />
                  <span className="text-sm text-blue-600 font-medium">+156 this week</span>
                </div>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Zap className="h-8 w-8 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Carbon Offset</p>
                <p className="text-3xl font-bold text-gray-900">1.2t</p>
                <div className="flex items-center mt-2">
                  <Leaf className="h-4 w-4 text-emerald-600 mr-1" />
                  <span className="text-sm text-emerald-600 font-medium">42% of footprint</span>
                </div>
              </div>
              <div className="bg-emerald-100 p-3 rounded-lg">
                <Leaf className="h-8 w-8 text-emerald-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Monthly Goal</p>
                <p className="text-3xl font-bold text-gray-900">78%</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                  <div className="bg-green-600 h-2 rounded-full w-3/4"></div>
                </div>
              </div>
              <div className="bg-orange-100 p-3 rounded-lg">
                <Target className="h-8 w-8 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Charts */}
          <div className="lg:col-span-2 space-y-8">
            {/* Carbon Footprint Trend */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Carbon Footprint Trend</h3>
                {user && (
                  <button
                    onClick={() => setShowAddActivity(true)}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center text-sm"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Activity
                  </button>
                )}
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={carbonData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Line type="monotone" dataKey="total" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', strokeWidth: 2, r: 6 }} />
                  <Line type="monotone" dataKey="transport" stroke="#3b82f6" strokeWidth={2} />
                  <Line type="monotone" dataKey="energy" stroke="#f59e0b" strokeWidth={2} />
                  <Line type="monotone" dataKey="consumption" stroke="#8b5cf6" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Category Breakdown */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Emissions by Category</h3>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-4">
                  {categoryData.map((category, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div 
                          className="w-4 h-4 rounded-full mr-3"
                          style={{ backgroundColor: category.color }}
                        ></div>
                        <span className="text-gray-700">{category.name}</span>
                      </div>
                      <span className="font-semibold text-gray-900">{category.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Activities */}
            {user && activities.length > 0 && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Activities</h3>
                <div className="space-y-4">
                  {activities.slice(0, 5).map((activity) => (
                    <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${
                          activity.activity_type === 'transport' ? 'bg-blue-100' :
                          activity.activity_type === 'energy' ? 'bg-green-100' :
                          activity.activity_type === 'consumption' ? 'bg-yellow-100' :
                          'bg-purple-100'
                        }`}>
                          {activity.activity_type === 'transport' && <Car className="h-5 w-5 text-blue-600" />}
                          {activity.activity_type === 'energy' && <Home className="h-5 w-5 text-green-600" />}
                          {activity.activity_type === 'consumption' && <ShoppingBag className="h-5 w-5 text-yellow-600" />}
                          {activity.activity_type === 'travel' && <Plane className="h-5 w-5 text-purple-600" />}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{activity.description}</div>
                          <div className="text-sm text-gray-600">{new Date(activity.date).toLocaleDateString()}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-900">{activity.carbon_amount} kg CO₂</div>
                        <div className="text-sm text-gray-600 capitalize">{activity.activity_type}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* AI Recommendations */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center mb-6">
                <Zap className="h-5 w-5 text-blue-600 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900">AI Recommendations</h3>
              </div>
              <div className="space-y-4">
                {(user ? recommendations.slice(0, 3) : [
                  { title: 'Switch to Electric Transport', impact: '15% reduction', description: 'Consider electric vehicles for daily commute', priority: 'high' },
                  { title: 'Smart Home Optimization', impact: '12% reduction', description: 'Install smart thermostats and LED lighting', priority: 'medium' },
                  { title: 'Renewable Energy Plan', impact: '25% reduction', description: 'Switch to a renewable energy provider', priority: 'high' }
                ]).map((rec, index) => (
                  <div key={index} className="p-4 border border-gray-100 rounded-lg hover:border-green-200 transition-colors">
                    <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-lg ${rec.priority === 'high' ? 'bg-red-100' : 'bg-yellow-100'}`}>
                        <Zap className={`h-5 w-5 ${rec.priority === 'high' ? 'text-red-600' : 'text-yellow-600'}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-medium text-gray-900">{rec.title}</h4>
                          <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">
                            {rec.impact || rec.impact_estimate}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">{rec.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Achievements</h3>
              <div className="space-y-4">
                {achievements.map((achievement, index) => (
                  <div key={index} className={`p-4 rounded-lg border ${achievement.unlocked ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-gray-50'}`}>
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${achievement.unlocked ? 'bg-green-100' : 'bg-gray-200'}`}>
                        <achievement.icon className={`h-5 w-5 ${achievement.unlocked ? 'text-green-600' : 'text-gray-400'}`} />
                      </div>
                      <div>
                        <h4 className={`font-medium ${achievement.unlocked ? 'text-green-900' : 'text-gray-500'}`}>
                          {achievement.title}
                        </h4>
                        <p className={`text-sm ${achievement.unlocked ? 'text-green-700' : 'text-gray-400'}`}>
                          {achievement.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl p-6 text-white">
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button 
                  onClick={() => setShowAddActivity(true)}
                  className="w-full bg-white/20 hover:bg-white/30 text-white p-3 rounded-lg transition-colors text-left"
                >
                  Log New Activity
                </button>
                <button className="w-full bg-white/20 hover:bg-white/30 text-white p-3 rounded-lg transition-colors text-left">
                  Purchase Carbon Offsets
                </button>
                <button className="w-full bg-white/20 hover:bg-white/30 text-white p-3 rounded-lg transition-colors text-left">
                  Join Challenge
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Add Activity Modal */}
        {showAddActivity && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Add Carbon Activity</h3>
              <form onSubmit={handleAddActivity} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Activity Type</label>
                  <select
                    value={newActivity.activity_type}
                    onChange={(e) => setNewActivity({...newActivity, activity_type: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="transport">Transport</option>
                    <option value="energy">Energy</option>
                    <option value="consumption">Consumption</option>
                    <option value="travel">Travel</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <input
                    type="text"
                    value={newActivity.description}
                    onChange={(e) => setNewActivity({...newActivity, description: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="e.g., Drove to work"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Carbon Amount (kg CO₂)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={newActivity.carbon_amount}
                    onChange={(e) => setNewActivity({...newActivity, carbon_amount: parseFloat(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="0.0"
                    required
                  />
                </div>
                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddActivity(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Add Activity
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;