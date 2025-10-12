import React, { useState } from 'react';
import { Trophy, Users, Calendar, Target, Zap, Award, Clock, CheckCircle, Star, Plus } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useUserChallenges } from '../hooks/useSupabaseData';

const Challenges = () => {
  const [activeTab, setActiveTab] = useState('active');
  const { user, profile } = useAuth();
  const { challenges, userChallenges, loading, joinChallenge, updateProgress } = useUserChallenges();

  const leaderboard = [
    { rank: 1, name: 'EcoWarrior2024', points: 2847, avatar: '🌱' },
    { rank: 2, name: 'GreenGuru', points: 2634, avatar: '🌿' },
    { rank: 3, name: 'SustainableSam', points: 2456, avatar: '♻️' },
    { rank: 4, name: 'ClimateChamp', points: 2234, avatar: '🌍' },
    { rank: 5, name: profile?.full_name || 'You', points: profile?.total_points || 1247, avatar: '👤', isUser: true }
  ];

  const upcomingChallenges = challenges.filter(challenge => 
    new Date(challenge.start_date) > new Date()
  );

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const handleJoinChallenge = async (challengeId) => {
    if (!user) return;
    const { error } = await joinChallenge(challengeId);
    if (error) {
      console.error('Error joining challenge:', error);
    }
  };

  const getUserChallengeStatus = (challengeId) => {
    return userChallenges.find(uc => uc.challenge_id === challengeId);
  };

  const getFilteredChallenges = () => {
    if (activeTab === 'upcoming') return upcomingChallenges;
    
    const activeChallenges = challenges.filter(challenge => 
      new Date(challenge.start_date) <= new Date() && new Date(challenge.end_date) >= new Date()
    );
    
    if (activeTab === 'active') {
      return activeChallenges.filter(challenge => {
        const userChallenge = getUserChallengeStatus(challenge.id);
        return !userChallenge || userChallenge.status === 'active';
      });
    }
    
    if (activeTab === 'completed') {
      return activeChallenges.filter(challenge => {
        const userChallenge = getUserChallengeStatus(challenge.id);
        return userChallenge && userChallenge.status === 'completed';
      });
    }
    
    return activeChallenges;
  };

  const filteredChallenges = getFilteredChallenges();

  // Calculate stats
  const activeChallengesCount = userChallenges.filter(uc => uc.status === 'active').length;
  const completedChallengesCount = userChallenges.filter(uc => uc.status === 'completed').length;
  const userRank = leaderboard.findIndex(user => user.isUser) + 1;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Green Challenges</h1>
          <p className="text-gray-600">Join gamified challenges and compete with the community</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Challenges</p>
                <p className="text-3xl font-bold text-gray-900">{activeChallengesCount}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Target className="h-8 w-8 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-3xl font-bold text-gray-900">{completedChallengesCount}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Points</p>
                <p className="text-3xl font-bold text-gray-900">{profile?.total_points || 0}</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-lg">
                <Star className="h-8 w-8 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Rank</p>
                <p className="text-3xl font-bold text-gray-900">#{userRank}</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <Trophy className="h-8 w-8 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-8">
              <div className="flex border-b border-gray-200">
                {['active', 'completed', 'upcoming'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 px-6 py-4 text-sm font-medium capitalize transition-colors ${
                      activeTab === tab
                        ? 'text-green-600 border-b-2 border-green-600'
                        : 'text-gray-600 hover:text-green-600'
                    }`}
                  >
                    {tab} Challenges
                  </button>
                ))}
              </div>

              <div className="p-6">
                {loading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
                    <p className="text-gray-600 mt-4">Loading challenges...</p>
                  </div>
                ) : filteredChallenges.length === 0 ? (
                  <div className="text-center py-8">
                    <Trophy className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No challenges found for this category.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {filteredChallenges.map((challenge) => {
                      const userChallenge = getUserChallengeStatus(challenge.id);
                      const isJoined = !!userChallenge;
                      const isCompleted = userChallenge?.status === 'completed';
                      const progress = userChallenge?.progress || 0;
                      
                      const startDate = new Date(challenge.start_date);
                      const endDate = new Date(challenge.end_date);
                      const now = new Date();
                      const daysLeft = Math.max(0, Math.ceil((endDate - now) / (1000 * 60 * 60 * 24)));
                      
                      return (
                        <div key={challenge.id} className="border border-gray-200 rounded-xl p-6 hover:border-green-200 transition-colors">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-start space-x-4">
                              <div className="bg-green-500 p-3 rounded-lg">
                                <Trophy className="h-6 w-6 text-white" />
                              </div>
                              <div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">{challenge.title}</h3>
                                <p className="text-gray-600 mb-3">{challenge.description}</p>
                                <div className="flex items-center space-x-4 text-sm text-gray-500">
                                  <div className="flex items-center">
                                    <Calendar className="h-4 w-4 mr-1" />
                                    {challenge.duration_days} days
                                  </div>
                                  <div className="flex items-center">
                                    <Users className="h-4 w-4 mr-1" />
                                    {challenge.participants_count?.toLocaleString() || 0} participants
                                  </div>
                                  {activeTab !== 'upcoming' && (
                                    <div className="flex items-center">
                                      <Clock className="h-4 w-4 mr-1" />
                                      {daysLeft} days left
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-green-600 mb-2">{challenge.reward_points} pts</div>
                              <span className={`text-xs px-3 py-1 rounded-full ${getDifficultyColor(challenge.difficulty)}`}>
                                {challenge.difficulty}
                              </span>
                            </div>
                          </div>

                          {isJoined && activeTab !== 'upcoming' && (
                            <div className="mb-4">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-gray-700">Progress</span>
                                <span className="text-sm font-medium text-gray-900">{progress}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-3">
                                <div 
                                  className="bg-green-600 h-3 rounded-full transition-all duration-500"
                                  style={{ width: `${progress}%` }}
                                ></div>
                              </div>
                            </div>
                          )}

                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Category: {challenge.category}</span>
                            {!user ? (
                              <button className="bg-gray-400 text-white px-6 py-2 rounded-lg cursor-not-allowed">
                                Sign in to Join
                              </button>
                            ) : activeTab === 'upcoming' ? (
                              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                                Notify Me
                              </button>
                            ) : isCompleted ? (
                              <div className="flex items-center text-green-600">
                                <CheckCircle className="h-5 w-5 mr-2" />
                                <span className="font-medium">Completed</span>
                              </div>
                            ) : isJoined ? (
                              <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium">
                                Continue Challenge
                              </button>
                            ) : (
                              <button
                                onClick={() => handleJoinChallenge(challenge.id)}
                                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
                              >
                                Join Challenge
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Leaderboard */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Leaderboard</h3>
              <div className="space-y-4">
                {leaderboard.map((user) => (
                  <div key={user.rank} className={`flex items-center justify-between p-3 rounded-lg ${user.isUser ? 'bg-green-50 border border-green-200' : 'bg-gray-50'}`}>
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        user.rank === 1 ? 'bg-yellow-100 text-yellow-800' :
                        user.rank === 2 ? 'bg-gray-100 text-gray-800' :
                        user.rank === 3 ? 'bg-orange-100 text-orange-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {user.rank}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-600">{user.points.toLocaleString()} points</div>
                      </div>
                    </div>
                    <div className="text-2xl">{user.avatar}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievement Showcase */}
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 text-white">
              <h3 className="text-lg font-semibold mb-4">Next Achievement</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Trophy className="h-8 w-8" />
                  <div>
                    <div className="font-medium">Challenge Master</div>
                    <div className="text-sm opacity-90">Complete 15 challenges</div>
                  </div>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div 
                    className="bg-white h-2 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (completedChallengesCount / 15) * 100)}%` }}
                  ></div>
                </div>
                <div className="text-sm opacity-90">{completedChallengesCount}/15 challenges completed</div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transition-colors text-left">
                  Create Custom Challenge
                </button>
                <button className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition-colors text-left">
                  Invite Friends
                </button>
                <button className="w-full bg-purple-600 text-white p-3 rounded-lg hover:bg-purple-700 transition-colors text-left">
                  View All Achievements
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Challenges;