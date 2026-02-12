'use client';

import { useState } from 'react';
import { auth, db } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { doc, updateDoc } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { User, Mail, Phone, GraduationCap, LogOut, Key } from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

export default function ProfileTab({ user, userData }) {
  const router = useRouter();
  const [showGmailSetup, setShowGmailSetup] = useState(false);
  const [gmailPassword, setGmailPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success('Logout सफल रहा');
      router.push('/');
    } catch (error) {
      console.error('Logout error:', error);
      toast.error('Logout में समस्या');
    }
  };

  const handleGmailSetup = async () => {
    if (!gmailPassword || gmailPassword.length !== 16) {
      toast.error('16 characters का App Password दर्ज करें');
      return;
    }

    setLoading(true);
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        gmailAppPassword: gmailPassword
      });
      toast.success('Gmail App Password save हो गया!');
      setShowGmailSetup(false);
      setGmailPassword('');
    } catch (error) {
      console.error('Gmail setup error:', error);
      toast.error('समस्या हुई, पुनः प्रयास करें');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6" data-testid="profile-tab">
      <div>
        <h1 className="text-3xl font-bold">प्रोफाइल</h1>
        <p className="text-muted-foreground">अपनी जानकारी और settings</p>
      </div>

      {/* Profile Info */}
      <Card>
        <CardHeader>
          <CardTitle>आपकी जानकारी</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-6">
            {userData?.photoURL ? (
              <img
                src={userData.photoURL}
                alt="Profile"
                className="w-20 h-20 rounded-full object-cover border-4 border-primary/20"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                {userData?.displayName?.charAt(0) || 'U'}
              </div>
            )}
            <div>
              <h3 className="text-xl font-semibold">{userData?.displayName}</h3>
              <p className="text-sm text-muted-foreground">{userData?.email}</p>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t">
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm">{userData?.phoneNumber}</span>
            </div>
            <div className="flex items-center gap-3">
              <GraduationCap className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm">{userData?.educationLevel}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Gmail Setup */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="w-5 h-5" />
            Gmail App Password
          </CardTitle>
          <CardDescription>
            Email भेजने के लिए आपके Gmail App Password की जरूरत है
          </CardDescription>
        </CardHeader>
        <CardContent>
          {userData?.gmailAppPassword ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-green-600">
                <div className="w-2 h-2 rounded-full bg-green-600"></div>
                <span className="text-sm font-medium">Gmail setup complete</span>
              </div>
              <Button variant="outline" onClick={() => setShowGmailSetup(true)}>
                Update Password
              </Button>
            </div>
          ) : (
            <Button onClick={() => setShowGmailSetup(true)} data-testid="setup-gmail-btn">
              Setup Gmail Password
            </Button>
          )}

          {showGmailSetup && (
            <div className="mt-6 p-4 border rounded-xl space-y-4">
              <div>
                <h4 className="font-semibold mb-2">कैसे पाएं App Password?</h4>
                <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                  <li>Google Account Management पर जाएं</li>
                  <li>"app password" search करें</li>
                  <li>16-character password generate करें</li>
                  <li>नीचे paste करें</li>
                </ol>
              </div>
              <Input
                type="text"
                placeholder="16-character password"
                value={gmailPassword}
                onChange={(e) => setGmailPassword(e.target.value)}
                maxLength={16}
                data-testid="gmail-password-input"
              />
              <div className="flex gap-3">
                <Button onClick={handleGmailSetup} disabled={loading} data-testid="save-gmail-password-btn">
                  {loading ? 'Saving...' : 'Save Password'}
                </Button>
                <Button variant="outline" onClick={() => setShowGmailSetup(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Subscription */}
      <Card>
        <CardHeader>
          <CardTitle>Subscription</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-lg text-green-600">Free Access</p>
              <p className="text-sm text-muted-foreground">Unlimited emails available</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Logout */}
      <Card className="border-red-200">
        <CardContent className="pt-6">
          <Button
            variant="outline"
            onClick={handleLogout}
            className="w-full text-red-600 border-red-200 hover:bg-red-50"
            data-testid="logout-button"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
