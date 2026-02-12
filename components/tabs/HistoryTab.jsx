'use client';

import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, where, orderBy, getDocs } from 'firebase/firestore';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, Calendar, Loader2 } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default function HistoryTab({ user }) {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmails = async () => {
      try {
        const q = query(
          collection(db, 'sentEmails'),
          where('userId', '==', user.uid),
          orderBy('sentAt', 'desc')
        );
        const snapshot = await getDocs(q);
        const emailData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setEmails(emailData);
      } catch (error) {
        console.error('Error fetching emails:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEmails();
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6" data-testid="history-tab">
      <div>
        <h1 className="text-3xl font-bold">भेजे गए Emails</h1>
        <p className="text-muted-foreground">आपके सभी emails का history</p>
      </div>

      {emails.length === 0 ? (
        <Card className="p-12 text-center">
          <Mail className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-xl font-semibold mb-2">कोई email नहीं मिला</h3>
          <p className="text-muted-foreground">आपने अभी तक कोई email नहीं भेजा है</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {emails.map((email) => (
            <Card key={email.id} className="hover:shadow-lg transition-shadow" data-testid="email-history-item">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Mail className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium text-muted-foreground">To:</span>
                      <span className="text-sm font-semibold">{email.to}</span>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{email.subject}</h3>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      email.status === 'sent'
                        ? 'bg-green-100 text-green-700'
                        : email.status === 'failed'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {email.status}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{email.body}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  {formatDate(email.sentAt)}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
