import React, { useState } from 'react';
import { Shield, Leaf, Globe, Factory, TreePine, Wind, CheckCircle, Star, Award, CreditCard } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCarbonOffsets } from '../hooks/useSupabaseData';

const CarbonOffset = () => {
  const [selectedAmount, setSelectedAmount] = useState(1);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  
  const { user } = useAuth();
  const { offsets, loading, purchaseOffset } = useCarbonOffsets();

  const offsetProjects = [
    {
      id: 1,
      name: 'Amazon Rainforest Conservation',
      type: 'Reforestation',
      location: 'Brazil',
      price: 25,
      rating: 4.9,
      verified: true,
      description: 'Protect and restore 10,000 hectares of Amazon rainforest',
      impact: '1 ton CO₂ absorbed per year',
      certification: 'VCS Verified',
      image: 'https://images.pexels.com/photos/1108701/pexels-photo-1108701.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: TreePine,
      color: 'bg-green-500',
      blockchain: '0x1a2b3c4d5e6f...',
      progress: 78
    },
    {
      id: 2,
      name: 'Wind Farm Development',
      type: 'Renewable Energy',
      location: 'Texas, USA',
      price: 30,
      rating: 4.7,
      verified: true,
      description: 'Build and operate wind turbines generating clean energy',
      impact: '1 ton CO₂ prevented per year',
      certification: 'Gold Standard',
      image: 'https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: Wind,
      color: 'bg-blue-500',
      blockchain: '0x2b3c4d5e6f7a...',
      progress: 92
    },
    {
      id: 3,
      name: 'Methane Capture Project',
      type: 'Industrial',
      location: 'California, USA',
      price: 35,
      rating: 4.8,
      verified: true,
      description: 'Capture and convert methane emissions from landfills',
      impact: '1 ton CO₂ equivalent reduced',
      certification: 'CAR Verified',
      image: 'https://images.pexels.com/photos/2800832/pexels-photo-2800832.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: Factory,
      color: 'bg-purple-500',
      blockchain: '0x3c4d5e6f7a8b...',
      progress: 65
    },
    {
      id: 4,
      name: 'Mangrove Restoration',
      type: 'Blue Carbon',
      location: 'Indonesia',
      price: 28,
      rating: 4.6,
      verified: true,
      description: 'Restore coastal mangrove ecosystems',
      impact: '1 ton CO₂ sequestered per year',
      certification: 'Plan Vivo',
      image: 'https://images.pexels.com/photos/1108701/pexels-photo-1108701.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: Globe,
      color: 'bg-teal-500',
      blockchain: '0x4d5e6f7a8b9c...',
      progress: 84
    }
  ];

  const calculateTotal = () => {
    if (!selectedProject) return 0;
    return selectedAmount * selectedProject.price;
  };

  const handlePurchase = async () => {
    if (!user || !selectedProject) return;

    const offsetData = {
      project_name: selectedProject.name,
      project_type: selectedProject.type,
      amount_tons: selectedAmount,
      price_per_ton: selectedProject.price,
      total_cost: calculateTotal() + 2.50
    };

    const { error } = await purchaseOffset(offsetData);
    if (!error) {
      setShowPurchaseModal(false);
      setSelectedProject(null);
      setSelectedAmount(1);
    }
  };

  // Calculate user stats from real offset data
  const totalOffset = offsets.reduce((sum, offset) => sum + parseFloat(offset.amount_tons), 0);
  const totalSpent = offsets.reduce((sum, offset) => sum + parseFloat(offset.total_cost), 0);
  const projectsSupported = new Set(offsets.map(offset => offset.project_name)).size;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Carbon Offset Marketplace</h1>
          <p className="text-gray-600">Purchase verified carbon offsets with blockchain transparency</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Offset</p>
                <p className="text-3xl font-bold text-gray-900">{totalOffset.toFixed(1)}t</p>
                <p className="text-sm text-green-600">CO₂ Offset</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <Leaf className="h-8 w-8 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Projects Supported</p>
                <p className="text-3xl font-bold text-gray-900">{projectsSupported}</p>
                <p className="text-sm text-blue-600">Active Projects</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Globe className="h-8 w-8 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Blockchain Verified</p>
                <p className="text-3xl font-bold text-gray-900">100%</p>
                <p className="text-sm text-purple-600">Transparent</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <Shield className="h-8 w-8 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Invested</p>
                <p className="text-3xl font-bold text-gray-900">${totalSpent.toFixed(0)}</p>
                <p className="text-sm text-yellow-600">In Offsets</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-lg">
                <Award className="h-8 w-8 text-yellow-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Project Selection */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Select Offset Project</h2>
              <div className="grid gap-6">
                {offsetProjects.map((project) => (
                  <div
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    className={`p-6 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                      selectedProject?.id === project.id
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 hover:border-green-300'
                    }`}
                  >
                    <div className="flex items-start space-x-4">
                      <img
                        src={project.image}
                        alt={project.name}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
                            <p className="text-sm text-gray-600">{project.location}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-green-600">${project.price}</div>
                            <div className="text-sm text-gray-600">per ton CO₂</div>
                          </div>
                        </div>

                        <p className="text-gray-700 mb-3">{project.description}</p>

                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-4">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${project.color} text-white`}>
                              {project.type}
                            </span>
                            <div className="flex items-center">
                              <Star className="h-4 w-4 text-yellow-400 mr-1" />
                              <span className="text-sm text-gray-600">{project.rating}</span>
                            </div>
                            {project.verified && (
                              <div className="flex items-center text-green-600">
                                <CheckCircle className="h-4 w-4 mr-1" />
                                <span className="text-sm">Verified</span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Impact: </span>
                            <span className="font-medium">{project.impact}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Certification: </span>
                            <span className="font-medium">{project.certification}</span>
                          </div>
                        </div>

                        <div className="mt-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-gray-600">Project Progress</span>
                            <span className="text-sm font-medium">{project.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-green-600 h-2 rounded-full transition-all duration-500"
                              style={{ width: `${project.progress}%` }}
                            ></div>
                          </div>
                        </div>

                        <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center text-sm text-gray-600">
                            <Shield className="h-4 w-4 mr-2" />
                            <span>Blockchain Hash: {project.blockchain}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Purchase Panel */}
          <div className="space-y-8">
            {/* Offset Calculator */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Calculate Offset</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount to Offset (tons CO₂)
                  </label>
                  <input
                    type="number"
                    min="0.1"
                    step="0.1"
                    value={selectedAmount}
                    onChange={(e) => setSelectedAmount(parseFloat(e.target.value) || 0)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                {selectedProject && (
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Selected Project</span>
                      </div>
                      <div className="font-medium text-gray-900">{selectedProject.name}</div>
                      <div className="text-sm text-gray-600">${selectedProject.price} per ton</div>
                    </div>

                    <div className="border-t pt-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-600">Subtotal</span>
                        <span className="font-medium">${(selectedAmount * selectedProject.price).toFixed(2)}</span>
                      </div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-600">Platform Fee</span>
                        <span className="font-medium">$2.50</span>
                      </div>
                      <div className="flex items-center justify-between text-lg font-bold border-t pt-2">
                        <span>Total</span>
                        <span className="text-green-600">${(calculateTotal() + 2.50).toFixed(2)}</span>
                      </div>
                    </div>

                    {user ? (
                      <button 
                        onClick={() => setShowPurchaseModal(true)}
                        className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
                      >
                        Purchase Carbon Offset
                      </button>
                    ) : (
                      <button className="w-full bg-gray-400 text-white py-3 rounded-lg cursor-not-allowed font-medium">
                        Sign in to Purchase
                      </button>
                    )}

                    <div className="text-center">
                      <div className="flex items-center justify-center text-sm text-gray-600">
                        <Shield className="h-4 w-4 mr-2" />
                        Secured by blockchain technology
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Transaction History */}
            {user && offsets.length > 0 && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Transactions</h3>
                <div className="space-y-4">
                  {offsets.slice(0, 3).map((offset) => (
                    <div key={offset.id} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-medium text-gray-900">{offset.project_name}</div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          offset.status === 'verified' 
                            ? 'bg-green-100 text-green-800' 
                            : offset.status === 'completed'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {offset.status}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 mb-2">{offset.amount_tons} tons CO₂</div>
                      <div className="text-xs text-gray-500">
                        {new Date(offset.created_at).toLocaleDateString()} • ${offset.total_cost}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Impact Summary */}
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl p-6 text-white">
              <h3 className="text-lg font-semibold mb-4">Your Impact</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span>Trees Equivalent</span>
                  <span className="font-bold">~{Math.round(totalOffset * 46)} trees</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Cars Off Road</span>
                  <span className="font-bold">~{(totalOffset * 0.22).toFixed(1)} cars/year</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Homes Powered</span>
                  <span className="font-bold">~{(totalOffset * 0.12).toFixed(1)} homes/year</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Purchase Confirmation Modal */}
        {showPurchaseModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Confirm Purchase</h3>
              <div className="space-y-4 mb-6">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="font-medium text-gray-900">{selectedProject?.name}</div>
                  <div className="text-sm text-gray-600">{selectedAmount} tons CO₂ × ${selectedProject?.price}</div>
                  <div className="text-lg font-bold text-green-600 mt-2">
                    Total: ${(calculateTotal() + 2.50).toFixed(2)}
                  </div>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Shield className="h-4 w-4 mr-2" />
                  <span>This transaction will be recorded on the blockchain for transparency</span>
                </div>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowPurchaseModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePurchase}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center"
                >
                  <CreditCard className="h-4 w-4 mr-2" />
                  Purchase
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CarbonOffset;