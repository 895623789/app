'use client';

import { Mail, Zap, TrendingUp, Clock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function HomeTab({ user, userData }) {
  const stats = [
    { label: 'Emails भेजे', value: '0', icon: Mail, color: 'text-indigo-600', bg: 'bg-indigo-100' },
    { label: 'आज भेजे', value: '0', icon: Zap, color: 'text-purple-600', bg: 'bg-purple-100' },
    { label: 'Templates', value: '10', icon: TrendingUp, color: 'text-pink-600', bg: 'bg-pink-100' },
    { label: 'बचाया समय', value: '0h', icon: Clock, color: 'text-blue-600', bg: 'bg-blue-100' }
  ];

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6" data-testid="home-tab">
      {/* Welcome Section */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          नमस्ते, {userData?.displayName || 'User'}!
        </h1>
        <p className="text-lg text-muted-foreground">
          आज आप क्या email भेजना चाहेंगे?
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl ${stat.bg}`}>
                    <Icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card className="glass">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>जल्दी से शुरू करें</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button className="w-full justify-start" size="lg" data-testid="start-chat-button">
            <Mail className="w-5 h-5 mr-3" />
            नया Email लिखें
          </Button>
          <Button variant="outline" className="w-full justify-start" size="lg">
            <FileText className="w-5 h-5 mr-3" />
            Template चुनें
          </Button>
        </CardContent>
      </Card>

      {/* Setup Gmail Card */}
      {!userData?.gmailAppPassword && (
        <Card className="border-2 border-primary/20 bg-gradient-to-r from-indigo-50 to-purple-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-6 h-6 text-primary" />
              Gmail Setup करें
            </CardTitle>
            <CardDescription>
              Email भेजने के लिए आपको अपना Gmail App Password setup करना होगा
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button data-testid="setup-gmail-button">
              Setup शुरू करें
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Subscription Status */}
      <Card>
        <CardHeader>
          <CardTitle>Subscription Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-semibold text-green-600">Free Access</p>
              <p className="text-sm text-muted-foreground">Unlimited emails - मालिक ने pricing enable नहीं की है</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
