import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Shield, Lock, Mail, User, CheckCircle, Eye, EyeOff } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'

const SignIn = () => {
  const navigate = useNavigate()
  const { signIn, signUp, isAuthenticated } = useAuth()

  const [signInEmail, setSignInEmail] = useState('')
  const [signInPassword, setSignInPassword] = useState('')
  const [signInError, setSignInError] = useState('')
  const [showSignInPassword, setShowSignInPassword] = useState(false)

  const [signUpName, setSignUpName] = useState('')
  const [signUpEmail, setSignUpEmail] = useState('')
  const [signUpPassword, setSignUpPassword] = useState('')
  const [signUpConfirmPassword, setSignUpConfirmPassword] = useState('')
  const [signUpError, setSignUpError] = useState('')
  const [showSignUpPassword, setShowSignUpPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  if (isAuthenticated) {
    navigate('/configuration')
    return null
  }

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  const handleSignIn = (e) => {
    e.preventDefault()
    setSignInError('')

    if (!signInEmail || !signInPassword) {
      setSignInError('Please fill in all fields')
      return
    }

    if (!validateEmail(signInEmail)) {
      setSignInError('Please enter a valid email address')
      return
    }

    if (signInPassword.length < 6) {
      setSignInError('Password must be at least 6 characters')
      return
    }

    const result = signIn(signInEmail, signInPassword)
    if (result.success) {
      navigate('/configuration')
    }
  }

  const handleSignUp = (e) => {
    e.preventDefault()
    setSignUpError('')

    if (!signUpName || !signUpEmail || !signUpPassword || !signUpConfirmPassword) {
      setSignUpError('Please fill in all fields')
      return
    }

    if (!validateEmail(signUpEmail)) {
      setSignUpError('Please enter a valid email address')
      return
    }

    if (signUpPassword.length < 6) {
      setSignUpError('Password must be at least 6 characters')
      return
    }

    if (signUpPassword !== signUpConfirmPassword) {
      setSignUpError('Passwords do not match')
      return
    }

    const result = signUp(signUpEmail, signUpPassword, signUpName)
    if (result.success) {
      navigate('/configuration')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-bounce"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      </div>

      <div className="w-full max-w-5xl relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="hidden md:block text-white">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-violet-400 to-purple-600 rounded-xl flex items-center justify-center">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-4xl font-bold">StackGuard</h1>
            </div>

            <h2 className="text-5xl font-bold mb-6 leading-tight">
              Secure Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400">Codebase</span>
            </h2>

            <p className="text-gray-300 text-lg mb-12">
              Advanced secret scanning and security best practices for your development workflow.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Real-time Scanning</h3>
                  <p className="text-gray-400">Detect vulnerabilities instantly</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Enterprise Security</h3>
                  <p className="text-gray-400">Military-grade encryption standards</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Team Collaboration</h3>
                  <p className="text-gray-400">Seamless integration with your workflow</p>
                </div>
              </div>
            </div>
          </div>

          <div className="slide-up">
            <Card className="shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
              <Tabs defaultValue="signin" className="w-full">
                <CardHeader className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-violet-400 to-purple-600 rounded-lg flex items-center justify-center md:hidden">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <CardTitle className="text-3xl mb-2">Welcome to StackGuard</CardTitle>
                  <CardDescription>Secure your codebase with advanced secret scanning</CardDescription>
                </CardHeader>

                <div className="px-6">
                  <TabsList className="grid w-full grid-cols-2 mb-6 bg-gray-100">
                    <TabsTrigger value="signin" className="data-[state=active]:bg-white data-[state=active]:text-violet-600">Sign In</TabsTrigger>
                    <TabsTrigger value="signup" className="data-[state=active]:bg-white data-[state=active]:text-violet-600">Sign Up</TabsTrigger>
                  </TabsList>
                </div>

                <TabsContent value="signin" className="mt-0">
                  <form onSubmit={handleSignIn}>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="signin-email" className="flex items-center gap-2">
                          <Mail className="w-4 h-4 text-violet-600" />
                          Email Address
                        </Label>
                        <Input
                          id="signin-email"
                          type="email"
                          placeholder="Enter your email"
                          value={signInEmail}
                          onChange={(e) => setSignInEmail(e.target.value)}
                          className="input-modern"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="signin-password" className="flex items-center gap-2">
                          <Lock className="w-4 h-4 text-violet-600" />
                          Password
                        </Label>
                        <div className="relative">
                          <Input
                            id="signin-password"
                            type={showSignInPassword ? 'text' : 'password'}
                            placeholder="Enter your password"
                            value={signInPassword}
                            onChange={(e) => setSignInPassword(e.target.value)}
                            className="input-modern pr-10"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowSignInPassword(!showSignInPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                          >
                            {showSignInPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      {signInError && (
                        <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-200">
                          {signInError}
                        </div>
                      )}
                    </CardContent>

                    <div className="px-6 pb-6">
                      <Button type="submit" className="w-full btn-primary">
                        Sign In
                      </Button>
                    </div>
                  </form>
                </TabsContent>

                <TabsContent value="signup" className="mt-0">
                  <form onSubmit={handleSignUp}>
                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        <Label htmlFor="signup-name" className="flex items-center gap-2">
                          <User className="w-4 h-4 text-violet-600" />
                          Full Name
                        </Label>
                        <Input
                          id="signup-name"
                          type="text"
                          placeholder="John Doe"
                          value={signUpName}
                          onChange={(e) => setSignUpName(e.target.value)}
                          className="input-modern"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="signup-email" className="flex items-center gap-2">
                          <Mail className="w-4 h-4 text-violet-600" />
                          Email
                        </Label>
                        <Input
                          id="signup-email"
                          type="email"
                          placeholder="Enter your email"
                          value={signUpEmail}
                          onChange={(e) => setSignUpEmail(e.target.value)}
                          className="input-modern"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="signup-password" className="flex items-center gap-2">
                          <Lock className="w-4 h-4 text-violet-600" />
                          Password
                        </Label>
                        <div className="relative">
                          <Input
                            id="signup-password"
                            type={showSignUpPassword ? 'text' : 'password'}
                            placeholder="Create a password"
                            value={signUpPassword}
                            onChange={(e) => setSignUpPassword(e.target.value)}
                            className="input-modern pr-10"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowSignUpPassword(!showSignUpPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                          >
                            {showSignUpPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="signup-confirm" className="flex items-center gap-2">
                          <Lock className="w-4 h-4 text-violet-600" />
                          Confirm Password
                        </Label>
                        <div className="relative">
                          <Input
                            id="signup-confirm"
                            type={showConfirmPassword ? 'text' : 'password'}
                            placeholder="Confirm your password"
                            value={signUpConfirmPassword}
                            onChange={(e) => setSignUpConfirmPassword(e.target.value)}
                            className="input-modern pr-10"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                          >
                            {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      {signUpError && (
                        <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-200">
                          {signUpError}
                        </div>
                      )}
                    </CardContent>

                    <div className="px-6 pb-6">
                      <Button type="submit" className="w-full btn-primary">
                        Create Account
                      </Button>
                    </div>
                  </form>
                </TabsContent>
              </Tabs>

              <div className="px-6 py-4 border-t border-gray-100 text-center text-sm text-gray-600">
                <p>By continuing, you agree to our Terms of Service and Privacy Policy</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignIn