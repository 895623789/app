'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, X, Smartphone, Zap, Lock } from 'lucide-react';

export default function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [showDetailedPrompt, setShowDetailedPrompt] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Check if already installed
    const isInStandaloneMode = window.matchMedia('(display-mode: standalone)').matches;
    setIsStandalone(isInStandaloneMode);

    if (isInStandaloneMode) return;

    // Check if prompt was dismissed
    const dismissedTime = localStorage.getItem('pwaPromptDismissed');
    if (dismissedTime) {
      const timeSinceDismiss = Date.now() - parseInt(dismissedTime);
      if (timeSinceDismiss < 3600000) {
        // Less than 1 hour
        return;
      }
    }

    // Listen for beforeinstallprompt
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      
      // Show prompt after 3 seconds
      setTimeout(() => {
        setShowPrompt(true);
      }, 3000);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === 'accepted') {
      setShowPrompt(false);
      setShowDetailedPrompt(false);
    }

    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    setShowDetailedPrompt(false);
    localStorage.setItem('pwaPromptDismissed', Date.now().toString());
  };

  if (isStandalone || !deferredPrompt) return null;

  return (
    <>
      {/* Simple Bottom Sheet Prompt */}
      {showPrompt && !showDetailedPrompt && (
        <div className="fixed bottom-20 lg:bottom-6 left-4 right-4 z-50 animate-slide-up">
          <Card className="shadow-2xl border-2 border-primary/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 flex-1">
                  <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-xl">
                    <Download className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Install Email Automation</p>
                    <p className="text-xs text-muted-foreground">Fast, offline access</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" onClick={handleInstall} data-testid="pwa-install-button">
                    Install
                  </Button>
                  <Button size="sm" variant="ghost" onClick={handleDismiss}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Detailed Prompt Modal */}
      {showDetailedPrompt && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end lg:items-center justify-center p-4 animate-fade-in">
          <Card className="w-full max-w-lg animate-slide-up">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-2xl">Install Our App</CardTitle>
                <Button variant="ghost" size="icon" onClick={handleDismiss}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
              <CardDescription>
                Get the best experience with our Progressive Web App
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-indigo-100 p-2 rounded-lg">
                    <Smartphone className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Home Screen Access</h4>
                    <p className="text-sm text-muted-foreground">
                      Launch directly from your home screen like a native app
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-purple-100 p-2 rounded-lg">
                    <Zap className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Faster Performance</h4>
                    <p className="text-sm text-muted-foreground">
                      Optimized loading and smooth experience
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-pink-100 p-2 rounded-lg">
                    <Lock className="w-5 h-5 text-pink-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Works Offline</h4>
                    <p className="text-sm text-muted-foreground">
                      Access key features even without internet
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Button onClick={handleInstall} className="w-full h-12" size="lg">
                  <Download className="w-5 h-5 mr-2" />
                  Install Now
                </Button>
                <Button variant="outline" onClick={handleDismiss} className="w-full">
                  Maybe Later
                </Button>
              </div>

              <p className="text-xs text-center text-muted-foreground">
                No app store needed • Instant installation • Easy uninstall
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Header Install Button */}
      {!showPrompt && !showDetailedPrompt && (
        <Button
          onClick={() => setShowDetailedPrompt(true)}
          variant="outline"
          size="sm"
          className="fixed top-4 right-4 z-40 hidden lg:flex"
          data-testid="header-install-button"
        >
          <Download className="w-4 h-4 mr-2" />
          Install App
        </Button>
      )}
    </>
  );
}
