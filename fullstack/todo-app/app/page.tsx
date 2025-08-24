'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckSquare, ArrowRight, Sparkles, Zap, Shield, Smartphone, Cpu } from 'lucide-react'

export default function HomePage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === 'authenticated') {
      router.push('/dashboard')
    }
  }, [status, router])

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="relative">
          <div className="animate-spin rounded-full h-32 w-32 border-4 border-transparent border-t-cyan-400 border-r-purple-500 glow-blue"></div>
          <Cpu className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-8 w-8 text-cyan-400 animate-pulse" />
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-6xl mx-auto text-center">
        {/* Hero Section */}
        <div className="flex justify-center mb-12">
          <div className="relative">
            <div className="bg-blue-600 rounded-full p-6 shadow-2xl">
              <CheckSquare className="h-20 w-20 text-white" />
            </div>
          </div>
        </div>
        
        <h1 className="text-6xl font-bold mb-8 text-white">
          Todo<span className="text-blue-400">App</span>
        </h1>
        
        <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-12">
          Organize your tasks with our clean, modern interface. 
          Stay productive and never miss a deadline.
        </p>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 p-3 rounded-full bg-blue-600 w-fit">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-blue-400 text-xl">Fast & Efficient</CardTitle>
              <CardDescription className="text-gray-300">
                Lightning-fast performance with intuitive design
              </CardDescription>
            </CardHeader>
          </Card>
          
          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 p-3 rounded-full bg-blue-600 w-fit">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-blue-400 text-xl">Secure</CardTitle>
              <CardDescription className="text-gray-300">
                Your data is protected with modern security practices
              </CardDescription>
            </CardHeader>
          </Card>
          
          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 p-3 rounded-full bg-blue-600 w-fit">
                <Smartphone className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-blue-400 text-xl">Responsive</CardTitle>
              <CardDescription className="text-gray-300">
                Works perfectly on desktop, tablet, and mobile
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Button 
            size="lg" 
            onClick={() => router.push('/auth/signin')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-4 text-xl"
          >
            Get Started
            <ArrowRight className="ml-3 h-6 w-6" />
          </Button>
          
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => router.push('/auth/signin')}
            className="border-2 border-blue-600 text-blue-400 hover:bg-blue-600/10 px-12 py-4 text-xl"
          >
            Sign In
          </Button>
        </div>

        {/* Bottom Accent */}
        <div className="mt-20 flex justify-center">
          <div className="w-64 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-50"></div>
        </div>
      </div>
    </div>
  )
}