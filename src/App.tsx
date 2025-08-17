import React, { useState } from 'react';
import { 
  User, 
  MapPin, 
  DollarSign, 
  Camera, 
  Clock, 
  TrendingUp,
  Bell,
  Settings,
  HelpCircle,
  Upload,
  Star,
  Eye,
  MessageSquare,
  Heart,
  Trophy,
  CreditCard,
  FileText,
  Phone,
  BookOpen,
  CheckCircle,
  AlertCircle,
  Play,
  Image,
  Calendar,
  Filter,
  Search,
  Languages,
  Wallet,
  BarChart3,
  Target,
  Award,
  Lightbulb,
  ChevronRight,
  ExternalLink,
  Download
} from 'lucide-react';

interface Promotion {
  id: string;
  thelaName: string;
  cuisine: string;
  location: string;
  payout: number;
  deadline: string;
  description: string;
  requirements: string[];
}

interface ActivePromotion {
  id: string;
  thelaName: string;
  payout: number;
  deadline: string;
  status: 'pending' | 'under_review' | 'verified' | 'paid';
  submittedAt?: string;
}

function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [language, setLanguage] = useState('en');

  const vloggerStats = {
    profileVerified: true,
    totalThelas: 47,
    totalPosts: 123,
    totalEarnings: 18500,
    monthlyEarnings: 4200,
    pendingEarnings: 1800,
    totalReach: 250000,
    averageEngagement: 8.5
  };

  const availablePromotions: Promotion[] = [
    {
      id: '1',
      thelaName: 'Sharma Ji Ka Dhaba',
      cuisine: 'North Indian',
      location: 'Connaught Place, Delhi',
      payout: 1500,
      deadline: '2025-01-25',
      description: 'Promote our special butter chicken and naan combo',
      requirements: ['Instagram Reel', 'Minimum 30s duration', 'Show food preparation']
    },
    {
      id: '2',
      thelaName: 'Mumbai Street Foods',
      cuisine: 'Street Food',
      location: 'Bandra West, Mumbai',
      payout: 2200,
      deadline: '2025-01-28',
      description: 'Feature our famous vada pav and cutting chai',
      requirements: ['YouTube Shorts', 'Instagram Story', 'Tag location']
    },
    {
      id: '3',
      thelaName: 'South Spice Corner',
      cuisine: 'South Indian',
      location: 'Koramangala, Bangalore',
      payout: 1800,
      deadline: '2025-01-30',
      description: 'Showcase our authentic dosa varieties and filter coffee',
      requirements: ['Instagram Reel', 'Show dosa making process', 'Mention taste']
    }
  ];

  const activePromotions: ActivePromotion[] = [
    {
      id: '1',
      thelaName: 'Rajesh Chaat Bhandar',
      payout: 1200,
      deadline: '2025-01-22',
      status: 'pending'
    },
    {
      id: '2',
      thelaName: 'Bengali Sweet House',
      payout: 1600,
      deadline: '2025-01-24',
      status: 'under_review',
      submittedAt: '2025-01-20'
    },
    {
      id: '3',
      thelaName: 'Punjabi Tadka',
      payout: 2000,
      deadline: '2025-01-18',
      status: 'verified'
    }
  ];

  const earningsHistory = [
    { month: 'Dec 2024', amount: 5200, promotions: 8 },
    { month: 'Nov 2024', amount: 4800, promotions: 7 },
    { month: 'Oct 2024', amount: 6100, promotions: 10 },
    { month: 'Sep 2024', amount: 3900, promotions: 6 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'under_review': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'verified': return 'text-green-600 bg-green-50 border-green-200';
      case 'paid': return 'text-purple-600 bg-purple-50 border-purple-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'Pending Submission';
      case 'under_review': return 'Under Review';
      case 'verified': return 'Verified';
      case 'paid': return 'Paid';
      default: return status;
    }
  };

  const navigation = [
    { id: 'overview', name: 'Overview', icon: User },
    { id: 'promotions', name: 'Available Promotions', icon: Target },
    { id: 'active', name: 'My Active Work', icon: Clock },
    { id: 'earnings', name: 'Earnings & Wallet', icon: Wallet },
    { id: 'showcase', name: 'Content Showcase', icon: Camera },
    { id: 'analytics', name: 'Analytics', icon: BarChart3 },
    { id: 'resources', name: 'Tips & Resources', icon: Lightbulb },
    { id: 'support', name: 'Help & Support', icon: HelpCircle }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                <Camera className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Bhookad</h1>
                <p className="text-xs text-orange-600">Vlogger Dashboard</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
                className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 hover:text-orange-600 transition-colors"
              >
                <Languages className="w-4 h-4" />
                <span>{language === 'en' ? 'हिंदी' : 'English'}</span>
              </button>
              
              <div className="relative">
                <Bell className="w-6 h-6 text-gray-600 hover:text-orange-600 cursor-pointer transition-colors" />
                <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-xs text-white font-semibold">3</span>
                </div>
              </div>
              
              <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-red-400 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-64 flex-shrink-0">
            <nav className="bg-white rounded-xl shadow-lg p-4 sticky top-8">
              <div className="space-y-1">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all ${
                        activeTab === item.id
                          ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                          : 'text-gray-600 hover:bg-orange-50 hover:text-orange-600'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Vlogger Overview</h2>
                    <div className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
                      vloggerStats.profileVerified 
                        ? 'bg-green-50 text-green-700 border border-green-200' 
                        : 'bg-red-50 text-red-700 border border-red-200'
                    }`}>
                      {vloggerStats.profileVerified ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <AlertCircle className="w-4 h-4" />
                      )}
                      <span className="font-semibold">
                        {vloggerStats.profileVerified ? 'Verified Profile' : 'Unverified Profile'}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-4 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-blue-100 text-sm">Total Thelas</p>
                          <p className="text-2xl font-bold">{vloggerStats.totalThelas}</p>
                        </div>
                        <MapPin className="w-8 h-8 text-blue-200" />
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-4 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-purple-100 text-sm">Total Posts</p>
                          <p className="text-2xl font-bold">{vloggerStats.totalPosts}</p>
                        </div>
                        <Camera className="w-8 h-8 text-purple-200" />
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-4 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-green-100 text-sm">Total Earnings</p>
                          <p className="text-2xl font-bold">₹{vloggerStats.totalEarnings.toLocaleString()}</p>
                        </div>
                        <DollarSign className="w-8 h-8 text-green-200" />
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-lg p-4 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-orange-100 text-sm">This Month</p>
                          <p className="text-2xl font-bold">₹{vloggerStats.monthlyEarnings.toLocaleString()}</p>
                        </div>
                        <TrendingUp className="w-8 h-8 text-orange-200" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Total Reach</span>
                        <span className="font-semibold text-gray-900">{vloggerStats.totalReach.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Avg. Engagement</span>
                        <span className="font-semibold text-gray-900">{vloggerStats.averageEngagement}%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Pending Earnings</span>
                        <span className="font-semibold text-orange-600">₹{vloggerStats.pendingEarnings.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                      <button 
                        onClick={() => setActiveTab('promotions')}
                        className="w-full flex items-center justify-between p-3 text-left border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors"
                      >
                        <span className="text-gray-700">Browse New Promotions</span>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </button>
                      <button 
                        onClick={() => setActiveTab('earnings')}
                        className="w-full flex items-center justify-between p-3 text-left border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors"
                      >
                        <span className="text-gray-700">Withdraw Earnings</span>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </button>
                      <button 
                        onClick={() => setActiveTab('showcase')}
                        className="w-full flex items-center justify-between p-3 text-left border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors"
                      >
                        <span className="text-gray-700">Upload New Content</span>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'promotions' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Available Promotions</h2>
                      <p className="text-gray-600">Find new thelas to promote and earn</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder="Search promotions..."
                          className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        />
                      </div>
                      <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                        <Filter className="w-4 h-4" />
                        <span>Filter</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6">
                    {availablePromotions.map((promotion) => (
                      <div key={promotion.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                        <div className="flex flex-col lg:flex-row justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h3 className="text-xl font-semibold text-gray-900">{promotion.thelaName}</h3>
                                <div className="flex items-center space-x-4 mt-2">
                                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800">
                                    {promotion.cuisine}
                                  </span>
                                  <div className="flex items-center text-gray-600">
                                    <MapPin className="w-4 h-4 mr-1" />
                                    <span className="text-sm">{promotion.location}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-2xl font-bold text-green-600">₹{promotion.payout}</div>
                                <div className="text-sm text-gray-500">Payout</div>
                              </div>
                            </div>
                            
                            <p className="text-gray-700 mb-4">{promotion.description}</p>
                            
                            <div className="mb-4">
                              <h4 className="font-medium text-gray-900 mb-2">Requirements:</h4>
                              <ul className="space-y-1">
                                {promotion.requirements.map((req, index) => (
                                  <li key={index} className="flex items-center text-sm text-gray-600">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    {req}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            
                            <div className="flex items-center text-sm text-gray-500">
                              <Calendar className="w-4 h-4 mr-1" />
                              <span>Deadline: {new Date(promotion.deadline).toLocaleDateString()}</span>
                            </div>
                          </div>
                          
                          <div className="flex flex-col justify-center">
                            <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-lg hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105 font-medium">
                              Apply Now
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'active' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">My Active Promotions</h2>
                  
                  <div className="space-y-6">
                    {activePromotions.map((promotion) => (
                      <div key={promotion.id} className="border border-gray-200 rounded-lg p-6">
                        <div className="flex flex-col lg:flex-row justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-4">
                              <div>
                                <h3 className="text-xl font-semibold text-gray-900">{promotion.thelaName}</h3>
                                <div className="flex items-center space-x-4 mt-2">
                                  <span className="text-green-600 font-semibold">₹{promotion.payout}</span>
                                  <div className="flex items-center text-gray-600">
                                    <Calendar className="w-4 h-4 mr-1" />
                                    <span className="text-sm">Due: {new Date(promotion.deadline).toLocaleDateString()}</span>
                                  </div>
                                </div>
                              </div>
                              <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(promotion.status)}`}>
                                {getStatusText(promotion.status)}
                              </div>
                            </div>
                            
                            {promotion.submittedAt && (
                              <p className="text-sm text-gray-600 mb-4">
                                Submitted on: {new Date(promotion.submittedAt).toLocaleDateString()}
                              </p>
                            )}
                          </div>
                          
                          <div className="flex flex-col space-y-2">
                            {promotion.status === 'pending' && (
                              <>
                                <button className="flex items-center justify-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                                  <Upload className="w-4 h-4" />
                                  <span>Upload Content</span>
                                </button>
                                <button className="flex items-center justify-center space-x-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                                  <FileText className="w-4 h-4" />
                                  <span>View Details</span>
                                </button>
                              </>
                            )}
                            
                            {promotion.status === 'under_review' && (
                              <button className="flex items-center justify-center space-x-2 border border-blue-300 text-blue-700 px-4 py-2 rounded-lg bg-blue-50">
                                <Clock className="w-4 h-4" />
                                <span>Under Review</span>
                              </button>
                            )}
                            
                            {promotion.status === 'verified' && (
                              <button className="flex items-center justify-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                                <CheckCircle className="w-4 h-4" />
                                <span>Verified</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'earnings' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-green-100 text-sm">Total Earnings</p>
                        <p className="text-3xl font-bold">₹{vloggerStats.totalEarnings.toLocaleString()}</p>
                      </div>
                      <Wallet className="w-10 h-10 text-green-200" />
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-blue-100 text-sm">This Month</p>
                        <p className="text-3xl font-bold">₹{vloggerStats.monthlyEarnings.toLocaleString()}</p>
                      </div>
                      <TrendingUp className="w-10 h-10 text-blue-200" />
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-6 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-orange-100 text-sm">Pending</p>
                        <p className="text-3xl font-bold">₹{vloggerStats.pendingEarnings.toLocaleString()}</p>
                      </div>
                      <Clock className="w-10 h-10 text-orange-200" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Withdraw Earnings</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Withdrawal Amount</label>
                        <input
                          type="number"
                          placeholder="Enter amount"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
                        <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                          <option>UPI</option>
                          <option>Bank Transfer</option>
                        </select>
                      </div>
                      <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-lg hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105 font-medium">
                        Withdraw Now
                      </button>
                    </div>
                  </div>
                  
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Earnings History</h3>
                    <div className="space-y-4">
                      {earningsHistory.map((record, index) => (
                        <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <div className="font-medium text-gray-900">{record.month}</div>
                            <div className="text-sm text-gray-600">{record.promotions} promotions</div>
                          </div>
                          <div className="text-lg font-semibold text-green-600">
                            ₹{record.amount.toLocaleString()}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'showcase' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Content Showcase</h2>
                      <p className="text-gray-600">Your promotional content portfolio</p>
                    </div>
                    <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-lg hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105 font-medium">
                      Upload New Content
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map((item) => (
                      <div key={item} className="group relative">
                        <div className="aspect-square bg-gradient-to-br from-orange-100 to-red-100 rounded-lg overflow-hidden">
                          <div className="w-full h-full flex items-center justify-center">
                            <Image className="w-12 h-12 text-orange-400" />
                          </div>
                        </div>
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 rounded-lg transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                          <div className="flex space-x-2">
                            <button className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors">
                              <Play className="w-4 h-4 text-gray-700" />
                            </button>
                            <button className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors">
                              <ExternalLink className="w-4 h-4 text-gray-700" />
                            </button>
                          </div>
                        </div>
                        <div className="mt-3">
                          <h3 className="font-medium text-gray-900">Promotional Video {item}</h3>
                          <p className="text-sm text-gray-600">12.5K views • 2 days ago</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Badges</h3>
                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center space-x-2 bg-yellow-50 text-yellow-700 px-4 py-2 rounded-full border border-yellow-200">
                      <Award className="w-5 h-5" />
                      <span className="font-medium">Top Rated Vlogger</span>
                    </div>
                    <div className="flex items-center space-x-2 bg-green-50 text-green-700 px-4 py-2 rounded-full border border-green-200">
                      <CheckCircle className="w-5 h-5" />
                      <span className="font-medium">Verified Creator</span>
                    </div>
                    <div className="flex items-center space-x-2 bg-purple-50 text-purple-700 px-4 py-2 rounded-full border border-purple-200">
                      <Star className="w-5 h-5" />
                      <span className="font-medium">Rising Star</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Analytics Dashboard</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-blue-600 text-sm font-medium">Total Reach</p>
                          <p className="text-2xl font-bold text-blue-700">{vloggerStats.totalReach.toLocaleString()}</p>
                        </div>
                        <Eye className="w-8 h-8 text-blue-500" />
                      </div>
                    </div>
                    
                    <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-green-600 text-sm font-medium">Avg. Engagement</p>
                          <p className="text-2xl font-bold text-green-700">{vloggerStats.averageEngagement}%</p>
                        </div>
                        <Heart className="w-8 h-8 text-green-500" />
                      </div>
                    </div>
                    
                    <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-purple-600 text-sm font-medium">Top Campaigns</p>
                          <p className="text-2xl font-bold text-purple-700">8</p>
                        </div>
                        <Trophy className="w-8 h-8 text-purple-500" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-900 mb-4">Top Performing Posts</h3>
                      <div className="space-y-3">
                        {[1, 2, 3, 4, 5].map((item) => (
                          <div key={item} className="flex items-center justify-between bg-white p-3 rounded-lg">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                                <Camera className="w-5 h-5 text-orange-600" />
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">Thela Video {item}</p>
                                <p className="text-sm text-gray-600">2 days ago</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-gray-900">{(Math.random() * 50 + 10).toFixed(1)}K</p>
                              <p className="text-sm text-gray-600">views</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-900 mb-4">Engagement Breakdown</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Heart className="w-5 h-5 text-red-500" />
                            <span className="text-gray-700">Likes</span>
                          </div>
                          <span className="font-semibold text-gray-900">12.5K</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <MessageSquare className="w-5 h-5 text-blue-500" />
                            <span className="text-gray-700">Comments</span>
                          </div>
                          <span className="font-semibold text-gray-900">1.2K</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <ExternalLink className="w-5 h-5 text-green-500" />
                            <span className="text-gray-700">Shares</span>
                          </div>
                          <span className="font-semibold text-gray-900">890</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'resources' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Tips & Resources</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
                      <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
                        <Camera className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">Best Practices for Food Reels</h3>
                      <p className="text-gray-600 text-sm mb-4">Learn how to create engaging food content that drives results</p>
                      <button className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center">
                        Read Guide <ChevronRight className="w-4 h-4 ml-1" />
                      </button>
                    </div>
                    
                    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
                      <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                        <DollarSign className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">Negotiate Better Payouts</h3>
                      <p className="text-gray-600 text-sm mb-4">Tips to maximize your earnings from promotional content</p>
                      <button className="text-green-600 hover:text-green-700 font-medium text-sm flex items-center">
                        Read Guide <ChevronRight className="w-4 h-4 ml-1" />
                      </button>
                    </div>
                    
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
                      <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mb-4">
                        <Image className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">Sample Shot Guide</h3>
                      <p className="text-gray-600 text-sm mb-4">Professional framing techniques for food photography</p>
                      <button className="text-purple-600 hover:text-purple-700 font-medium text-sm flex items-center">
                        View Examples <ChevronRight className="w-4 h-4 ml-1" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="mt-8 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-6 border border-orange-200">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Lightbulb className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Pro Tip of the Week</h3>
                        <p className="text-gray-700">Use natural lighting when filming food content. Golden hour (early morning or late afternoon) provides the best lighting for appetizing food shots.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'support' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Help & Support</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
                      <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
                        <Phone className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">Chat with Bhookad Team</h3>
                      <p className="text-gray-600 text-sm mb-4">Get instant support from our team</p>
                      <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                        Start Chat
                      </button>
                    </div>
                    
                    <div className="bg-green-50 rounded-lg p-6 border border-green-200">
                      <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                        <FileText className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">Report an Issue</h3>
                      <p className="text-gray-600 text-sm mb-4">Submit a detailed report about any problems</p>
                      <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors">
                        Report Issue
                      </button>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="font-semibold text-gray-900 mb-4">Frequently Asked Questions</h3>
                    <div className="space-y-4">
                      {[
                        {
                          question: "How do I get approved faster?",
                          answer: "Complete your profile, upload high-quality sample content, and verify your social media accounts."
                        },
                        {
                          question: "When will I receive my payment?",
                          answer: "Payments are processed within 5-7 business days after your content is verified."
                        },
                        {
                          question: "Can I negotiate promotion terms?",
                          answer: "Yes, you can discuss specific requirements with the thela owner before accepting a promotion."
                        },
                        {
                          question: "What if my content gets rejected?",
                          answer: "You'll receive detailed feedback and can resubmit improved content within the deadline."
                        }
                      ].map((faq, index) => (
                        <div key={index} className="bg-white rounded-lg p-4">
                          <h4 className="font-medium text-gray-900 mb-2">{faq.question}</h4>
                          <p className="text-gray-600 text-sm">{faq.answer}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-orange-50 rounded-lg p-6 border border-orange-200">
                    <div className="flex items-start space-x-4">
                      <BookOpen className="w-6 h-6 text-orange-600 mt-1" />
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Complete User Guide</h3>
                        <p className="text-gray-600 mb-4">Download our comprehensive guide to becoming a successful Bhookad vlogger</p>
                        <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors flex items-center space-x-2">
                          <Download className="w-4 h-4" />
                          <span>Download Guide</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;