'use client';

import { useState } from 'react';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Mail, Sparkles, Zap, Shield } from 'lucide-react';
import { toast } from 'sonner';

export default function LoginPage() {
  const [loading, setLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      toast.success('स्वागत है! आपने सफलतापूर्वक लॉगिन किया');
    } catch (error) {
      console.error('Login error:', error);
      toast.error('लॉगिन में समस्या हुई, कृपया पुनः प्रयास करें');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Mobile View */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 lg:hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="w-full max-w-md space-y-8 animate-fade-in">
          {/* App Icon with Animation */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-2xl animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-indigo-500 to-purple-600 p-6 rounded-3xl shadow-2xl">
                <Mail className="w-16 h-16 text-white" />
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="text-center space-y-3">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Email Automation
            </h1>
            <p className="text-base text-muted-foreground">
              AI के साथ professional emails भेजें
            </p>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <div className="glass p-4 rounded-2xl flex items-start gap-3">
              <div className="bg-indigo-100 p-2 rounded-xl">
                <Sparkles className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">AI-Powered</h3>
                <p className="text-xs text-muted-foreground">Gemini AI से emails लिखें</p>
              </div>
            </div>

            <div className="glass p-4 rounded-2xl flex items-start gap-3">
              <div className="bg-purple-100 p-2 rounded-xl">
                <Zap className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Instant Sending</h3>
                <p className="text-xs text-muted-foreground">अपने Gmail से भेजें</p>
              </div>
            </div>

            <div className="glass p-4 rounded-2xl flex items-start gap-3">
              <div className="bg-pink-100 p-2 rounded-xl">
                <Shield className="w-5 h-5 text-pink-600" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Secure & Private</h3>
                <p className="text-xs text-muted-foreground">आपका data सुरक्षित है</p>
              </div>
            </div>
          </div>

          {/* Sign In Button */}
          <Button
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full h-14 text-base shadow-lg shadow-primary/30"
            data-testid="google-signin-button"
          >
            {loading ? (
              <span>Loading...</span>
            ) : (
              <>
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Google से Sign In करें
              </>
            )}
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            Sign in करके आप हमारे Terms और Privacy Policy से सहमत हैं
          </p>
        </div>
      </div>

      {/* Desktop View - Split Screen */}
      <div className="hidden lg:flex flex-1">
        {/* Left Side - Login Form */}
        <div className="w-1/2 flex items-center justify-center p-12 bg-white">
          <div className="w-full max-w-md space-y-8">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-3 rounded-2xl">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold">Email Automation</h1>
              </div>
              <p className="text-lg text-muted-foreground">
                AI-powered professional email automation
              </p>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">शुरू करें</h2>
                <Button
                  onClick={handleGoogleSignIn}
                  disabled={loading}
                  className="w-full h-14 text-base shadow-lg shadow-primary/30"
                  data-testid="google-signin-button-desktop"
                >
                  {loading ? (
                    <span>Loading...</span>
                  ) : (
                    <>
                      <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                        <path
                          fill="currentColor"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="currentColor"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        />
                      </svg>
                      Google से Sign In करें
                    </>
                  )}
                </Button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 p-4 rounded-xl bg-indigo-50">
                  <Sparkles className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                  <p className="text-sm text-indigo-900">AI-powered email composition</p>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-purple-50">
                  <Zap className="w-5 h-5 text-purple-600 flex-shrink-0" />
                  <p className="text-sm text-purple-900">Send from your Gmail account</p>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-pink-50">
                  <Shield className="w-5 h-5 text-pink-600 flex-shrink-0" />
                  <p className="text-sm text-pink-900">Secure and encrypted</p>
                </div>
              </div>
            </div>

            <p className="text-xs text-muted-foreground">
              By signing in, you agree to our Terms of Service and Privacy Policy
            </p>
          </div>
        </div>

        {/* Right Side - Hero Image/Animation */}
        <div className="w-1/2 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
          <div className="relative z-10 text-white space-y-8 max-w-lg">
            <h2 className="text-5xl font-bold leading-tight">
              Automate Your Email Workflow
            </h2>
            <p className="text-xl text-white/90">
              Save hours every day with AI-powered email composition and automation
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-white"></div>
                <span className="text-lg">Send personalized bulk emails</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-white"></div>
                <span className="text-lg">AI remembers your preferences</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-white"></div>
                <span className="text-lg">Professional templates included</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
