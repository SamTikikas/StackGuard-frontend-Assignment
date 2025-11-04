import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Layout from '../components/layout/Layout'
import { Button } from '../components/ui/button'
import { Label } from '../components/ui/label'
import { Textarea } from '../components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Lock, CheckCircle, AlertCircle, Key } from 'lucide-react'

const Configuration = () => {
  const navigate = useNavigate()
  const { saveConfigKey, hasConfigKey } = useAuth()
  const [configKey, setConfigKey] = useState('')
  const [error, setError] = useState('')

  if (hasConfigKey) {
    navigate('/dashboard')
    return null
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    const keyLength = configKey.trim().length

    if (keyLength < 100) {
      const message = 'Configuration key must be at least 100 characters. Current length: ' + keyLength
      setError(message)
      return
    }

    if (keyLength > 1000) {
      const message = 'Configuration key must not exceed 1000 characters. Current length: ' + keyLength
      setError(message)
      return
    }

    const result = saveConfigKey(configKey.trim())
    if (result.success) {
      navigate('/dashboard')
    }
  }

  const keyLength = configKey.trim().length
  const isValid = keyLength >= 100 && keyLength <= 1000

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 py-12">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Key className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold mb-3 text-gray-900">Configuration Key</h1>
            <p className="text-gray-600 text-lg">
              Enter your secure configuration key to access the dashboard
            </p>
          </div>

          <Card className="shadow-xl border-0 mb-8">
            <CardHeader className="bg-gradient-to-r from-violet-50 to-purple-50 rounded-t-lg">
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-violet-600" />
                <div>
                  <CardTitle>Secure Configuration</CardTitle>
                  <CardDescription>
                    Your key is encrypted and stored securely. Enter between 100-1000 characters.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="pt-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <Label htmlFor="config-key" className="text-base font-semibold">Configuration Key</Label>
                    <span className={isValid ? 'text-sm font-medium text-green-600' : keyLength > 0 ? 'text-sm font-medium text-orange-600' : 'text-sm font-medium text-gray-500'}>
                      {keyLength} / 1000
                    </span>
                  </div>

                  <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-violet-500 to-purple-600 transition-all duration-300 rounded-full"
                      style={{ width: Math.min((keyLength / 100) * 100, 100) + '%' }}
                    ></div>
                  </div>
                </div>

                <Textarea
                  id="config-key"
                  placeholder="Paste your configuration key here... (minimum 100 characters)"
                  value={configKey}
                  onChange={(e) => setConfigKey(e.target.value)}
                  rows={10}
                  className="resize-none font-mono text-sm border-2 border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all"
                  required
                />

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-700">
                    <strong>Tip:</strong> You can paste any text, code snippets, or configuration data. Just make sure it is at least 100 characters long!
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900">Requirements:</h4>
                  <div className="grid gap-3">
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                      {keyLength >= 100 ? (
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0"></div>
                      )}
                      <span className={keyLength >= 100 ? 'text-green-700 font-medium' : 'text-gray-700'}>
                        Minimum 100 characters {keyLength >= 100 && '✓'}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                      {keyLength <= 1000 && keyLength > 0 ? (
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0"></div>
                      )}
                      <span className={keyLength <= 1000 ? 'text-gray-700' : 'text-red-700 font-medium'}>
                        Maximum 1000 characters {keyLength <= 1000 && keyLength > 0 && '✓'}
                      </span>
                    </div>
                  </div>
                </div>

                {error && (
                  <div className="text-sm text-red-600 bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                    {error}
                  </div>
                )}

                <Button 
                  type="submit" 
                  className="w-full btn-primary h-12 text-base"
                  disabled={!isValid}
                >
                  {isValid ? 'Save Configuration and Continue' : 'Enter at least 100 characters'}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm">
              <div className="w-10 h-10 bg-violet-100 rounded-lg flex items-center justify-center mb-3">
                <Lock className="w-5 h-5 text-violet-600" />
              </div>
              <h3 className="font-semibold mb-1 text-gray-900">Encrypted</h3>
              <p className="text-sm text-gray-600">Your key is encrypted and protected</p>
            </div>

            <div className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mb-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="font-semibold mb-1 text-gray-900">Verified</h3>
              <p className="text-sm text-gray-600">Industry-standard verification</p>
            </div>

            <div className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
                <Key className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-1 text-gray-900">Secure</h3>
              <p className="text-sm text-gray-600">Protected with advanced security</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Configuration