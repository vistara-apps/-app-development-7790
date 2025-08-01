import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Crown, Rocket, ArrowRight } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

function PricingPage() {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [paymentStatus, setPaymentStatus] = useState({});
  const { createSession } = usePaymentContext();

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      icon: <Zap className="w-8 h-8" />,
      price: { monthly: 99, yearly: 990 },
      description: 'Perfect for small retailers getting started',
      features: [
        'Up to 1,000 try-ons/month',
        'Basic 3D visualization',
        'Size recommendations',
        'Email support',
        'Basic analytics',
        'SDK integration'
      ],
      buttonText: 'Start Free Trial',
      popular: false
    },
    {
      id: 'professional',
      name: 'Professional',
      icon: <Crown className="w-8 h-8" />,
      price: { monthly: 299, yearly: 2990 },
      description: 'Ideal for growing e-commerce businesses',
      features: [
        'Up to 10,000 try-ons/month',
        'Advanced 3D visualization',
        'AI-powered fit recommendations',
        'Priority support',
        'Advanced analytics & reporting',
        'Custom SDK integration',
        'A/B testing tools',
        'Multi-store support'
      ],
      buttonText: 'Start Free Trial',
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      icon: <Rocket className="w-8 h-8" />,
      price: { monthly: 'Custom', yearly: 'Custom' },
      description: 'For large retailers with high volume',
      features: [
        'Unlimited try-ons',
        'Premium 3D visualization',
        'Custom AI training',
        'Dedicated account manager',
        'White-label solution',
        'Advanced API access',
        'Custom integrations',
        'SLA guarantee',
        'On-premise deployment'
      ],
      buttonText: 'Contact Sales',
      popular: false
    }
  ];

  const handleSubscribe = async (plan) => {
    if (plan.id === 'enterprise') {
      // Handle enterprise contact
      window.open('mailto:sales@tryon.ai?subject=Enterprise Plan Inquiry', '_blank');
      return;
    }

    try {
      setPaymentStatus({ [plan.id]: 'processing' });
      await createSession();
      setPaymentStatus({ [plan.id]: 'success' });
      
      // Simulate successful subscription
      setTimeout(() => {
        setPaymentStatus({ [plan.id]: 'completed' });
      }, 2000);
    } catch (error) {
      console.error('Payment failed:', error);
      setPaymentStatus({ [plan.id]: 'error' });
    }
  };

  return (
    <div className="pt-24 pb-12 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Choose Your Plan
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            Dynamic pricing based on your business size and needs. Start with our free trial and scale as you grow.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-white bg-opacity-10 rounded-lg p-1">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-md transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-white text-blue-600 font-semibold'
                  : 'text-white hover:text-blue-200'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-md transition-all ${
                billingCycle === 'yearly'
                  ? 'bg-white text-blue-600 font-semibold'
                  : 'text-white hover:text-blue-200'
              }`}
            >
              Yearly
              <span className="ml-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                Save 17%
              </span>
            </button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative rounded-2xl p-8 ${
                plan.popular
                  ? 'bg-gradient-to-br from-blue-500 to-purple-600 scale-105'
                  : 'feature-card'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-bold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                  plan.popular ? 'bg-white bg-opacity-20' : 'bg-gradient-to-r from-blue-500 to-purple-600'
                }`}>
                  <div className="text-white">
                    {plan.icon}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-blue-100 mb-4">{plan.description}</p>
                
                <div className="mb-6">
                  <span className="text-4xl font-bold text-white">
                    {typeof plan.price[billingCycle] === 'number' ? '$' : ''}
                    {plan.price[billingCycle]}
                  </span>
                  {typeof plan.price[billingCycle] === 'number' && (
                    <span className="text-blue-200">/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                  )}
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-white">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleSubscribe(plan)}
                disabled={paymentStatus[plan.id] === 'processing'}
                className={`w-full py-4 rounded-lg font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'bg-white text-blue-600 hover:bg-gray-100'
                    : paymentStatus[plan.id] === 'success'
                    ? 'bg-green-500 text-white'
                    : paymentStatus[plan.id] === 'error'
                    ? 'bg-red-500 text-white'
                    : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700'
                } ${paymentStatus[plan.id] === 'processing' ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {paymentStatus[plan.id] === 'processing' && '⏳ Processing...'}
                {paymentStatus[plan.id] === 'success' && '✅ Payment Successful'}
                {paymentStatus[plan.id] === 'error' && '❌ Payment Failed - Retry'}
                {paymentStatus[plan.id] === 'completed' && '🎉 Welcome to TryOn.ai!'}
                {!paymentStatus[plan.id] && (
                  <>
                    {plan.buttonText}
                    <ArrowRight className="w-5 h-5 ml-2 inline" />
                  </>
                )}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Enterprise CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="feature-card text-center"
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            Need a Custom Solution?
          </h2>
          <p className="text-xl text-blue-100 mb-6 max-w-2xl mx-auto">
            Our enterprise plan offers unlimited try-ons, white-label solutions, and dedicated support for high-volume retailers.
          </p>
          <button className="btn-primary">
            Contact Our Sales Team
            <ArrowRight className="w-5 h-5 ml-2" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}

export default PricingPage;