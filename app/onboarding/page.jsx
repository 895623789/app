'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { auth, db, storage } from '@/lib/firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Camera, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function OnboardingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [photoURL, setPhotoURL] = useState(null);
  const [formData, setFormData] = useState({
    phoneNumber: '',
    educationLevel: '',
    displayName: ''
  });

  useEffect(() => {
    const checkUser = async () => {
      const user = auth.currentUser;
      if (!user) {
        router.push('/');
        return;
      }

      // Check if user already onboarded
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      if (userDoc.exists() && userDoc.data().onboarded) {
        router.push('/dashboard');
      } else {
        setFormData(prev => ({
          ...prev,
          displayName: user.displayName || ''
        }));
        setPhotoURL(user.photoURL);
      }
    };

    checkUser();
  }, [router]);

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error('फोटो 5MB से छोटी होनी चाहिए');
      return;
    }

    setUploading(true);
    try {
      const user = auth.currentUser;
      const storageRef = ref(storage, `profile_photos/${user.uid}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      setPhotoURL(url);
      toast.success('फोटो अपलोड हो गई');
    } catch (error) {
      console.error('Photo upload error:', error);
      toast.error('फोटो अपलोड में समस्या');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.phoneNumber || !formData.educationLevel) {
      toast.error('कृपया सभी जानकारी भरें');
      return;
    }

    setLoading(true);
    try {
      const user = auth.currentUser;
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: user.email,
        displayName: formData.displayName,
        photoURL: photoURL,
        phoneNumber: formData.phoneNumber,
        educationLevel: formData.educationLevel,
        role: 'user',
        subscriptionType: 'free',
        subscriptionExpiry: null,
        onboarded: true,
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString()
      });

      // Create user memory document
      await setDoc(doc(db, 'userMemory', user.uid), {
        userId: user.uid,
        notes: [],
        resumeURL: null,
        skills: [],
        experience: '',
        updatedAt: new Date().toISOString()
      });

      toast.success('प्रोफाइल सेटअप पूरा हुआ!');
      router.push('/dashboard');
    } catch (error) {
      console.error('Onboarding error:', error);
      toast.error('समस्या हुई, पुनः प्रयास करें');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-6">
      <Card className="w-full max-w-md shadow-xl" data-testid="onboarding-card">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl">अपनी प्रोफाइल बनाएं</CardTitle>
          <CardDescription>अपनी जानकारी साझा करें</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Profile Photo */}
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                {photoURL ? (
                  <img
                    src={photoURL}
                    alt="Profile"
                    className="w-24 h-24 rounded-full object-cover border-4 border-primary/20"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold">
                    {formData.displayName.charAt(0).toUpperCase()}
                  </div>
                )}
                <label
                  htmlFor="photo-upload"
                  className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full cursor-pointer hover:bg-primary/90 transition-all"
                  data-testid="photo-upload-button"
                >
                  {uploading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Camera className="w-4 h-4" />
                  )}
                </label>
                <input
                  id="photo-upload"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                  disabled={uploading}
                />
              </div>
              <p className="text-xs text-muted-foreground">फोटो अपलोड करें (Optional)</p>
            </div>

            {/* Name */}
            <div className="space-y-2">
              <label className="text-sm font-medium">नाम</label>
              <Input
                type="text"
                placeholder="आपका नाम"
                value={formData.displayName}
                onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                required
                data-testid="name-input"
              />
            </div>

            {/* Phone Number */}
            <div className="space-y-2">
              <label className="text-sm font-medium">मोबाइल नंबर *</label>
              <Input
                type="tel"
                placeholder="10 अंकों का नंबर"
                value={formData.phoneNumber}
                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                pattern="[0-9]{10}"
                maxLength={10}
                required
                data-testid="phone-input"
              />
            </div>

            {/* Education Level */}
            <div className="space-y-2">
              <label className="text-sm font-medium">शिक्षा स्तर *</label>
              <Select
                value={formData.educationLevel}
                onValueChange={(value) => setFormData({ ...formData, educationLevel: value })}
                required
              >
                <SelectTrigger data-testid="education-select">
                  <SelectValue placeholder="चुनें" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10th">10वीं कक्षा</SelectItem>
                  <SelectItem value="12th">12वीं कक्षा</SelectItem>
                  <SelectItem value="college">कॉलेज में पढ़ रहे हैं</SelectItem>
                  <SelectItem value="completed">पूरी हो गई</SelectItem>
                  <SelectItem value="other">अन्य</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full h-12"
              disabled={loading}
              data-testid="onboarding-submit-button"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                'शुरू करें'
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
