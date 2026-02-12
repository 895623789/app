'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth, db } from '@/lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import HomeTab from '@/components/tabs/HomeTab';
import ChatTab from '@/components/tabs/ChatTab';
import HistoryTab from '@/components/tabs/HistoryTab';
import TemplatesTab from '@/components/tabs/TemplatesTab';
import ProfileTab from '@/components/tabs/ProfileTab';

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [activeTab, setActiveTab] = useState('home');
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        router.push('/');
        return;
      }

      try {
        const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
        if (!userDoc.exists() || !userDoc.data().onboarded) {
          router.push('/onboarding');
          return;
        }

        setUser(currentUser);
        setUserData(userDoc.data());
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const renderTab = () => {
    switch (activeTab) {
      case 'home':
        return <HomeTab user={user} userData={userData} />;
      case 'chat':
        return <ChatTab user={user} userData={userData} />;
      case 'history':
        return <HistoryTab user={user} />;
      case 'templates':
        return <TemplatesTab user={user} />;
      case 'profile':
        return <ProfileTab user={user} userData={userData} />;
      default:
        return <HomeTab user={user} userData={userData} />;
    }
  };

  return (
    <DashboardLayout
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      user={user}
      userData={userData}
    >
      {renderTab()}
    </DashboardLayout>
  );
}
