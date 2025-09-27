'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { User } from '@/lib/supabase'
import { BarChart3, Users, CreditCard, TrendingUp, Settings, LogOut } from 'lucide-react'
import Link from 'next/link'
import toast from 'react-hot-toast'

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getUser()
  }, [])

  const getUser = async () => {
    try {
      const { data: { user: authUser } } = await supabase.auth.getUser()
      
      if (!authUser) {
        router.push('/auth/signin')
        return
      }

      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', authUser.id)
        .single()

      if (error) {
        console.error('Error fetching user:', error)
        return
      }

      setUser(data)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut()
      toast.success('Signed out successfully')
      router.push('/')
    } catch (error) {
      toast.error('Error signing out')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const stats = [
    { name: 'Total API Calls', value: '12,345', icon: BarChart3, change: '+12%' },
    { name: 'Active Users', value: '2,543', icon: Users, change: '+8%' },
    { name: 'Revenue', value: '$4,567', icon: CreditCard, change: '+23%' },
    { name: 'Growth Rate', value: '34%', icon: TrendingUp, change: '+5%' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container-custom">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold gradient-text">
                SaasKit
              </Link>
              <nav className="ml-10 flex space-x-8">
                <Link href="/dashboard" className="text-primary-600 font-medium">
                  Dashboard
                </Link>
                <Link href="/dashboard/api-keys" className="text-gray-600 hover:text-gray-900">
                  API Keys
                </Link>
                <Link href="/dashboard/usage" className="text-gray-600 hover:text-gray-900">
                  Usage
                </Link>
                <Link href="/dashboard/billing" className="text-gray-600 hover:text-gray-900">
                  Billing
                </Link>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Welcome, {user.full_name || user.email}
              </span>
              <Link href="/dashboard/settings" className="p-2 text-gray-600 hover:text-gray-900">
                <Settings className="h-5 w-5" />
              </Link>
              <button
                onClick={handleSignOut}
                className="p-2 text-gray-600 hover:text-gray-900"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container-custom py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Welcome back! Here's what's happening with your account.
          </p>
        </div>

        {/* Subscription Status */}
        <div className="mb-8">
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Current Plan: {user.subscription_tier?.toUpperCase() || 'FREE'}
                </h3>
                <p className="text-gray-600">
                  {user.subscription_tier === 'free' 
                    ? 'Upgrade to unlock more features and higher limits'
                    : 'You have access to all premium features'
                  }
                </p>
              </div>
              <div>
                {user.subscription_tier === 'free' ? (
                  <Link href="/pricing" className="btn-primary">
                    Upgrade Plan
                  </Link>
                ) : (
                  <Link href="/dashboard/billing" className="btn-secondary">
                    Manage Billing
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.name} className="card p-6">
                <div className="flex items-center">
                  <div className="shrink-0">
                    <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                      <Icon className="h-5 w-5 text-primary-600" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                    <div className="flex items-baseline">
                      <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                      <p className="ml-2 text-sm font-medium text-green-600">{stat.change}</p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link href="/dashboard/api-keys" className="block p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                  <span className="text-gray-900">Generate new API key</span>
                </div>
              </Link>
              <Link href="/dashboard/usage" className="block p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-secondary-600 rounded-full mr-3"></div>
                  <span className="text-gray-900">View usage analytics</span>
                </div>
              </Link>
              <Link href="/pricing" className="block p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                  <span className="text-gray-900">Upgrade subscription</span>
                </div>
              </Link>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2">
                <span className="text-gray-600">API key created</span>
                <span className="text-sm text-gray-500">2 hours ago</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-gray-600">Plan upgraded to Pro</span>
                <span className="text-sm text-gray-500">1 day ago</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-gray-600">Account created</span>
                <span className="text-sm text-gray-500">3 days ago</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}