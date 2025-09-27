import { Check, X, Zap, Crown, Rocket } from 'lucide-react'
import Link from 'next/link'

export default function PricingPage() {
  const plans = [
    {
      name: 'Free',
      price: 0,
      description: 'Perfect for getting started',
      icon: Zap,
      features: [
        '1,000 API calls/month',
        'Basic analytics',
        'Email support',
        '1 API key',
        'Community access'
      ],
      limitations: [
        'No custom domains',
        'No priority support',
        'No advanced features'
      ],
      cta: 'Get Started',
      popular: false,
      ctaVariant: 'secondary' as const
    },
    {
      name: 'Pro',
      price: 29,
      description: 'For growing businesses',
      icon: Crown,
      features: [
        '50,000 API calls/month',
        'Advanced analytics',
        'Priority email support',
        '5 API keys',
        'Custom domains',
        'Webhooks',
        'Rate limiting controls'
      ],
      limitations: [
        'No phone support',
        'No dedicated support manager'
      ],
      cta: 'Start Pro Trial',
      popular: true,
      ctaVariant: 'primary' as const
    },
    {
      name: 'Enterprise',
      price: 99,
      description: 'For large-scale applications',
      icon: Rocket,
      features: [
        'Unlimited API calls',
        'Real-time analytics',
        '24/7 phone & email support',
        'Unlimited API keys',
        'Custom domains',
        'Advanced webhooks',
        'Custom rate limits',
        'SLA guarantee',
        'Dedicated support manager',
        'Custom integrations'
      ],
      limitations: [],
      cta: 'Contact Sales',
      popular: false,
      ctaVariant: 'primary' as const
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="container-custom">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-2xl font-bold gradient-text">
              SaasKit
            </Link>
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/features" className="text-gray-600 hover:text-gray-900 transition-colors">
                Features
              </Link>
              <Link href="/pricing" className="text-primary-600 font-medium">
                Pricing
              </Link>
              <Link href="/docs" className="text-gray-600 hover:text-gray-900 transition-colors">
                Docs
              </Link>
              <Link href="/contact" className="text-gray-600 hover:text-gray-900 transition-colors">
                Contact
              </Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Link href="/auth/signin" className="btn-secondary">
                Sign In
              </Link>
              <Link href="/auth/signup" className="btn-primary">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="section-padding bg-linear-to-br from-gray-50 to-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h1 className="hero-title text-gray-900 mb-6">
              Simple, Transparent Pricing
            </h1>
            <p className="hero-subtitle mb-8 mx-auto">
              Choose the perfect plan for your needs. Upgrade or downgrade at any time.
            </p>
            <div className="flex items-center justify-center mb-8">
              <span className="text-gray-600 mr-3">Monthly</span>
              <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2">
                <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1" />
              </button>
              <span className="text-gray-600 ml-3">
                Yearly 
                <span className="ml-1 bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded">
                  Save 20%
                </span>
              </span>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan) => {
              const Icon = plan.icon
              return (
                <div
                  key={plan.name}
                  className={`card relative p-8 ${
                    plan.popular
                      ? 'border-2 border-primary-500 shadow-lg scale-105'
                      : 'border border-gray-200'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="text-center mb-8">
                    <div className={`w-12 h-12 mx-auto mb-4 rounded-lg flex items-center justify-center ${
                      plan.popular ? 'bg-primary-100' : 'bg-gray-100'
                    }`}>
                      <Icon className={`h-6 w-6 ${
                        plan.popular ? 'text-primary-600' : 'text-gray-600'
                      }`} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <p className="text-gray-600 mb-4">{plan.description}</p>
                    <div className="mb-4">
                      <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
                      <span className="text-gray-600">/month</span>
                    </div>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-sm font-semibold text-gray-900 mb-4">What's included:</h4>
                    <ul className="space-y-3">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5 shrink-0" />
                          <span className="text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {plan.limitations.length > 0 && (
                    <div className="mb-8">
                      <h4 className="text-sm font-semibold text-gray-900 mb-4">Not included:</h4>
                      <ul className="space-y-3">
                        {plan.limitations.map((limitation, index) => (
                          <li key={index} className="flex items-start">
                            <X className="h-5 w-5 text-gray-400 mr-3 mt-0.5 shrink-0" />
                            <span className="text-gray-500">{limitation}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-auto">
                    <Link
                      href={plan.name === 'Enterprise' ? '/contact' : '/auth/signup'}
                      className={`w-full ${
                        plan.ctaVariant === 'primary' ? 'btn-primary' : 'btn-secondary'
                      } block text-center`}
                    >
                      {plan.cta}
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Have questions? We're here to help.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  question: "Can I change my plan anytime?",
                  answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any billing differences."
                },
                {
                  question: "What payment methods do you accept?",
                  answer: "We accept all major credit cards (Visa, MasterCard, American Express) and PayPal. All payments are processed securely through Stripe."
                },
                {
                  question: "Is there a free trial?",
                  answer: "Yes! All paid plans come with a 14-day free trial. No credit card required for the free plan."
                },
                {
                  question: "What happens if I exceed my API limits?",
                  answer: "If you exceed your monthly API call limit, your requests will be throttled. You can upgrade your plan or purchase additional API calls as needed."
                },
                {
                  question: "Do you offer custom enterprise plans?",
                  answer: "Yes, we offer custom enterprise solutions with dedicated support, custom integrations, and flexible pricing. Contact our sales team to learn more."
                },
                {
                  question: "How do refunds work?",
                  answer: "We offer a 30-day money-back guarantee for all paid plans. If you're not satisfied, contact us for a full refund within 30 days of your purchase."
                }
              ].map((faq, index) => (
                <div key={index} className="card p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600">
        <div className="container-custom">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to get started?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Join thousands of developers building amazing applications with SaasKit.
            </p>
            <Link href="/auth/signup" className="btn-secondary">
              Start Your Free Trial
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container-custom">
          <div className="text-center">
            <Link href="/" className="text-2xl font-bold gradient-text">
              SaasKit
            </Link>
            <p className="text-gray-400 mt-4">
              The fastest way to build and launch your SaaS application.
            </p>
            <div className="mt-8 flex justify-center space-x-6">
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
                Terms
              </Link>
              <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                Contact
              </Link>
            </div>
            <p className="text-gray-500 text-sm mt-8">
              &copy; 2024 SaasKit. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}