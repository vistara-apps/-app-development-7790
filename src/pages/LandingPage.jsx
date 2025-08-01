import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Zap, 
  TrendingUp, 
  ShoppingBag, 
  BarChart3, 
  Smartphone,
  Users,
  Shield,
  ArrowRight
} from 'lucide-react';

function LandingPage() {
  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Personalized Fit Recommendations",
      description: "AI-powered size suggestions based on user selfies and preferences to ensure perfect fit every time."
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Interactive 3D Visualizations",
      description: "Realistic 3D models showing how clothing looks and fits on each individual user's body type."
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Plug-and-Play SDK",
      description: "Easy integration into any e-commerce platform with our lightweight, developer-friendly SDK."
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Conversion Tracking",
      description: "Detailed analytics showing the impact on conversion rates, AOV, and return reduction."
    }
  ];

  const stats = [
    { number: "40%", label: "Increase in Conversions" },
    { number: "65%", label: "Reduction in Returns" },
    { number: "2M+", label: "Virtual Try-Ons" },
    { number: "500+", label: "Retail Partners" }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              The Virtual Fitting Room That
              <span className="gradient-text block mt-2">
                Boosts Conversions
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Transform your e-commerce experience with AI-powered virtual try-on technology. 
              Reduce returns, increase sales, and delight customers.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link to="/try-on" className="btn-primary">
                Try Demo <ArrowRight className="w-5 h-5 ml-2 inline" />
              </Link>
              <Link to="/pricing" className="btn-secondary">
                View Pricing
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-blue-200">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Why Choose TryOn.ai?
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Our cutting-edge AI technology provides the most realistic virtual try-on experience, 
              helping retailers boost sales and customer satisfaction.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="feature-card text-center"
              >
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-blue-100">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              How It Works
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Simple integration, powerful results
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="feature-card text-center"
            >
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                Upload & Analyze
              </h3>
              <p className="text-blue-100">
                Customers upload a selfie and our AI analyzes body measurements and fit preferences
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="feature-card text-center"
            >
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                Virtual Try-On
              </h3>
              <p className="text-blue-100">
                See realistic 3D visualizations of how clothing items look and fit on your body
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="feature-card text-center"
            >
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                Perfect Purchase
              </h3>
              <p className="text-blue-100">
                Get personalized size recommendations and buy with confidence
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center glass-effect rounded-2xl p-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your E-commerce?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join hundreds of retailers who have already boosted their conversions and reduced returns with TryOn.ai
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/pricing" className="btn-primary">
              Get Started Today
            </Link>
            <Link to="/try-on" className="btn-secondary">
              Try Demo First
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

export default LandingPage;