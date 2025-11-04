import Layout from '../components/layout/Layout'
import { useAuth } from '../hooks/useAuth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { useNavigate } from 'react-router-dom'
import { Shield, Lock, CheckCircle, Zap, TrendingUp, Users } from 'lucide-react'

const Dashboard = () => {
  const { user, configKey, signOut } = useAuth()
  const navigate = useNavigate()

  const handleResetConfig = () => {
    if (window.confirm('Reset your configuration? You will need to re-enter your key.')) {
      localStorage.removeItem('configKey')
      window.location.href = '/configuration'
    }
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-slate-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-12">
            <div className="bg-gradient-to-r from-violet-600 to-purple-600 rounded-2xl p-8 md:p-12 text-white shadow-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                  <Shield className="w-6 h-6" />
                </div>
                <h1 className="text-4xl md:text-5xl font-bold">Dashboard Page</h1>
              </div>
              <p className="text-white/90 text-lg max-w-2xl">
                Welcome to your secure StackGuard dashboard. Your codebase is protected with advanced security measures.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-violet-600" />
                    User Information
                  </CardTitle>
                  <CheckCircle className="w-5 h-5 text-green-500" />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-gradient-to-r from-violet-50 to-purple-50 rounded-lg p-4">
                  <p className="text-sm font-medium text-gray-600 mb-1">Full Name</p>
                  <p className="text-xl font-bold text-gray-900">{user?.name || 'N/A'}</p>
                </div>
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4">
                  <p className="text-sm font-medium text-gray-600 mb-1">Email Address</p>
                  <p className="text-lg font-semibold text-gray-900 break-all">{user?.email || 'N/A'}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Lock className="w-5 h-5 text-green-600" />
                    Configuration Status
                  </CardTitle>
                  <div className="flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                    <CheckCircle className="w-4 h-4" />
                    Active
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4">
                  <p className="text-sm font-medium text-gray-600 mb-1">Status</p>
                  <p className="text-xl font-bold text-green-600">Check Configured</p>
                </div>
                <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg p-4">
                  <p className="text-sm font-medium text-gray-600 mb-1">Key Length</p>
                  <p className="text-lg font-semibold text-gray-900">{configKey?.length || 0} / 1000 characters</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="shadow-lg border-0 bg-gradient-to-br from-blue-50 to-cyan-50 hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
                  <Zap className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle>Real-time Protection</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-700">
                  Your code is continuously monitored for security vulnerabilities and threats.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 bg-gradient-to-br from-purple-50 to-pink-50 hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-3">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle>Performance Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-700">
                  Track security metrics and get insights into your codebase health.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 bg-gradient-to-br from-green-50 to-emerald-50 hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-3">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle>Enterprise Security</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-700">
                  Military-grade encryption and compliance with industry standards.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm text-center">
              <p className="text-3xl font-bold text-violet-600 mb-1">0</p>
              <p className="text-sm text-gray-600">Vulnerabilities</p>
            </div>
            <div className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm text-center">
              <p className="text-3xl font-bold text-green-600 mb-1">100%</p>
              <p className="text-sm text-gray-600">Protected</p>
            </div>
            <div className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm text-center">
              <p className="text-3xl font-bold text-blue-600 mb-1">24/7</p>
              <p className="text-sm text-gray-600">Monitoring</p>
            </div>
            <div className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm text-center">
              <p className="text-3xl font-bold text-orange-600 mb-1">INF</p>
              <p className="text-sm text-gray-600">Uptime</p>
            </div>
          </div>

          <div className="flex gap-4">
            <Button 
              onClick={handleResetConfig} 
              variant="outline" 
              className="flex-1"
            >
              Reset Configuration
            </Button>
            <Button 
              onClick={() => {
                signOut()
                navigate('/')
              }} 
              variant="outline" 
              className="flex-1"
            >
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Dashboard