import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  RotateCcw,
  Calendar,
  Download,
  Settings,
  Plus,
  BarChart3
} from 'lucide-react';

function Dashboard() {
  const [timeRange, setTimeRange] = useState('7d');

  const stats = [
    {
      title: 'Total Try-Ons',
      value: '12,456',
      change: '+23%',
      icon: <Users className="w-6 h-6" />,
      positive: true
    },
    {
      title: 'Conversion Rate',
      value: '18.5%',
      change: '+5.2%',
      icon: <TrendingUp className="w-6 h-6" />,
      positive: true
    },
    {
      title: 'Return Rate',
      value: '8.3%',
      change: '-12%',
      icon: <RotateCcw className="w-6 h-6" />,
      positive: true
    },
    {
      title: 'Revenue Impact',
      value: '$45,230',
      change: '+31%',
      icon: <ShoppingBag className="w-6 h-6" />,
      positive: true
    }
  ];

  const recentTryOns = [
    { id: 1, product: 'Classic White T-Shirt', user: 'Sarah M.', size: 'M', purchased: true, time: '2 min ago' },
    { id: 2, product: 'Denim Jacket', user: 'Mike R.', size: 'L', purchased: false, time: '5 min ago' },
    { id: 3, product: 'Summer Dress', user: 'Emma K.', size: 'S', purchased: true, time: '8 min ago' },
    { id: 4, product: 'Casual Hoodie', user: 'Alex P.', size: 'XL', purchased: true, time: '12 min ago' },
    { id: 5, product: 'Classic White T-Shirt', user: 'Lisa H.', size: 'M', purchased: false, time: '15 min ago' }
  ];

  const topProducts = [
    { name: 'Classic White T-Shirt', tryOns: 2340, conversions: 432, rate: '18.5%' },
    { name: 'Denim Jacket', tryOns: 1890, conversions: 378, rate: '20.0%' },
    { name: 'Summer Dress', tryOns: 1567, conversions: 282, rate: '18.0%' },
    { name: 'Casual Hoodie', tryOns: 1234, conversions: 234, rate: '19.0%' }
  ];

  return (
    <div className="pt-24 pb-12 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8"
        >
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Analytics Dashboard</h1>
            <p className="text-blue-200">Track your virtual try-on performance and insights</p>
          </div>
          
          <div className="flex items-center space-x-4 mt-4 lg:mt-0">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="bg-white bg-opacity-10 border border-white border-opacity-30 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="24h" className="text-black">Last 24 hours</option>
              <option value="7d" className="text-black">Last 7 days</option>
              <option value="30d" className="text-black">Last 30 days</option>
              <option value="90d" className="text-black">Last 90 days</option>
            </select>
            
            <button className="btn-secondary flex items-center">
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="feature-card"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-3 rounded-lg text-white">
                  {stat.icon}
                </div>
                <span className={`text-sm font-semibold ${
                  stat.positive ? 'text-green-400' : 'text-red-400'
                }`}>
                  {stat.change}
                </span>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
              <p className="text-blue-200">{stat.title}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Conversion Chart */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="feature-card"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Conversion Trends</h2>
              <BarChart3 className="w-6 h-6 text-blue-400" />
            </div>
            
            <div className="h-64 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <p className="text-white text-lg">Interactive Chart Placeholder</p>
            </div>
          </motion.div>

          {/* Top Products */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="feature-card"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Top Products</h2>
              <Plus className="w-6 h-6 text-blue-400" />
            </div>
            
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={index} className="bg-white bg-opacity-5 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white font-semibold">{product.name}</h3>
                    <span className="text-green-400 font-bold">{product.rate}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm text-blue-200">
                    <span>{product.tryOns} try-ons</span>
                    <span>{product.conversions} conversions</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="feature-card"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Recent Try-Ons</h2>
            <Settings className="w-6 h-6 text-blue-400" />
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white border-opacity-20">
                  <th className="text-left text-blue-200 p-3">Product</th>
                  <th className="text-left text-blue-200 p-3">User</th>
                  <th className="text-left text-blue-200 p-3">Size</th>
                  <th className="text-left text-blue-200 p-3">Status</th>
                  <th className="text-left text-blue-200 p-3">Time</th>
                </tr>
              </thead>
              <tbody>
                {recentTryOns.map((tryOn) => (
                  <tr key={tryOn.id} className="border-b border-white border-opacity-10">
                    <td className="text-white p-3">{tryOn.product}</td>
                    <td className="text-blue-200 p-3">{tryOn.user}</td>
                    <td className="text-white p-3">{tryOn.size}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        tryOn.purchased 
                          ? 'bg-green-500 bg-opacity-20 text-green-400 border border-green-500'
                          : 'bg-yellow-500 bg-opacity-20 text-yellow-400 border border-yellow-500'
                      }`}>
                        {tryOn.purchased ? 'Purchased' : 'Browsing'}
                      </span>
                    </td>
                    <td className="text-blue-200 p-3">{tryOn.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Dashboard;