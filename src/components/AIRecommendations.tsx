import React, { useState } from 'react';
import { Brain, Zap, TrendingUp, Target, Lightbulb, Car, Home, ShoppingBag, Plane, Leaf, CheckCircle, Clock, Star } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useAIRecommendations } from '../hooks/useSupabaseData';

const AIRecommendations = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { user } = useAuth();
  const { recommendations, loading, markImplemented } = useAIRecommendations();

  const categories = [
    { id: 'all', name: 'All Recommendations', icon: Brain },
    { id: 'transport', name: 'Transport', icon: Car },
    { id: 'energy', name: 'Energy', icon: Zap },
    { id: 'consumption', name: 'Consumption', icon: ShoppingBag },
    { id: 'travel', name: 'Travel', icon: Plane }
  ];

  const aiInsights = [
    {
      icon: TrendingUp,
      title: 'Trending Improvement',
      description: 'Your carbon footprint has decreased 15% this month',
      color: 'bg-green-500'
    },
    {
      icon: Target,
      title: 'Goal Progress',
      description: '78% towards your annual reduction target',
      color: 'bg-blue-500'
    },
    {
      icon: Lightbulb,
      title: 'Quick Win Available',
      description: '3 easy actions could save 0.5 tons CO₂ this week',
      color: 'bg-yellow-500'
    }
  ];

  const filteredRecommendations = recommendations.filter(rec => 
    selectedCategory === 'all' || rec.category === selectedCategory
  );

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const handleImplement = async (id) => {
    const { error } = await markImplemented(id);
    if (error) {
      console.error('Error marking recommendation as implemented:', error);
    }
  };

  const implementedCount = recommendations.filter(rec => rec.implemented).length;
  const averageConfidence = recommendations.length > 0 
    ? Math.round(recommendations.reduce((sum, rec) => sum + rec.confidence_score, 0) / recommendations.length)
    : 87;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-3 rounded-lg mr-4">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">AI Recommendations</h1>
              <p className="text-gray-600">Personalized sustainability tips powered by machine learning</p>
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {aiInsights.map((insight, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center space-x-4">
                <div className={`${insight.color} p-3 rounded-lg`}>
                  <insight.icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{insight.title}</h3>
                  <p className="text-sm text-gray-600">{insight.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Category Filter */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 sticky top-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-green-100 text-green-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <category.icon className="h-5 w-5" />
                    <span className="font-medium">{category.name}</span>
                  </button>
                ))}
              </div>

              <div className="mt-8 p-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg">
                <div className="flex items-center mb-2">
                  <Brain className="h-5 w-5 text-purple-600 mr-2" />
                  <span className="font-medium text-purple-900">AI Confidence</span>
                </div>
                <div className="text-2xl font-bold text-purple-900">{averageConfidence}%</div>
                <div className="text-sm text-purple-700">Average accuracy</div>
              </div>

              {user && (
                <div className="mt-6 p-4 bg-green-50 rounded-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{implementedCount}</div>
                    <div className="text-sm text-green-700">Recommendations Implemented</div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Recommendations */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Loading AI recommendations...</p>
              </div>
            ) : filteredRecommendations.length === 0 ? (
              <div className="text-center py-12">
                <Brain className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No recommendations found for this category.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredRecommendations.map((rec) => (
                  <div key={rec.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-xl font-semibold text-gray-900">{rec.title}</h3>
                          {rec.implemented && (
                            <div className="flex items-center text-green-600">
                              <CheckCircle className="h-5 w-5 mr-1" />
                              <span className="text-sm font-medium">Implemented</span>
                            </div>
                          )}
                        </div>
                        <p className="text-gray-700 mb-4">{rec.description}</p>
                      </div>
                      <div className="text-right ml-6">
                        <div className="text-2xl font-bold text-green-600">{rec.impact_estimate}</div>
                        <div className="text-sm text-gray-600">potential reduction</div>
                      </div>
                    </div>

                    {/* AI Insight */}
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg mb-4">
                      <div className="flex items-start space-x-3">
                        <Brain className="h-5 w-5 text-purple-600 mt-0.5" />
                        <div>
                          <div className="font-medium text-purple-900 mb-1">AI Analysis</div>
                          <p className="text-sm text-purple-800">
                            Based on your activity patterns, this recommendation has a high likelihood of success 
                            and significant environmental impact.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      <div className="text-center">
                        <div className="text-sm text-gray-600">Difficulty</div>
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(rec.difficulty)}`}>
                          {rec.difficulty}
                        </span>
                      </div>
                      <div className="text-center">
                        <div className="text-sm text-gray-600">Category</div>
                        <div className="font-medium text-gray-900 capitalize">{rec.category}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm text-gray-600">Impact</div>
                        <div className="font-medium text-green-600">{rec.impact_estimate}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm text-gray-600">Confidence</div>
                        <div className="flex items-center justify-center">
                          <Star className="h-4 w-4 text-yellow-400 mr-1" />
                          <span className="font-medium text-gray-900">{rec.confidence_score}%</span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <div className="flex items-center space-x-4">
                        <button className="text-sm text-gray-600 hover:text-green-600 transition-colors">
                          Learn More
                        </button>
                        <button className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                          Share Feedback
                        </button>
                      </div>
                      {user && !rec.implemented ? (
                        <button
                          onClick={() => handleImplement(rec.id)}
                          className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
                        >
                          Mark as Implemented
                        </button>
                      ) : rec.implemented ? (
                        <div className="flex items-center text-green-600">
                          <CheckCircle className="h-5 w-5 mr-2" />
                          <span className="font-medium">Completed</span>
                        </div>
                      ) : (
                        <button className="bg-gray-400 text-white px-6 py-2 rounded-lg cursor-not-allowed font-medium">
                          Sign in to Track
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Load More */}
            <div className="text-center mt-8">
              <button className="bg-gray-100 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-200 transition-colors font-medium">
                Load More Recommendations
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIRecommendations;