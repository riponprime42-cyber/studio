
'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { createUpgradeOrder } from '@/app/actions/razorpay-actions';
import { useUser, useFirestore } from '@/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { Loader2, Zap } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

declare global {
  interface Window {
    Razorpay: any;
  }
}

export function UpgradeButton({ className }: { className?: string }) {
  const [loading, setLoading] = useState(false);
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();

  const handleUpgrade = async () => {
    if (!user || !db) {
      toast({
        variant: 'destructive',
        title: 'Authentication Required',
        description: 'Please sign in to upgrade your account.',
      });
      return;
    }

    setLoading(true);

    try {
      const order = await createUpgradeOrder();

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: 'Monitorix AI',
        description: 'Pro Plan Subscription',
        order_id: order.id,
        handler: async function (response: any) {
          // On success, update Firestore
          const userRef = doc(db, 'users', user.uid);
          setDoc(userRef, {
            subscription: 'pro',
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            updatedAt: serverTimestamp(),
          }, { merge: true });

          toast({
            title: 'Upgrade Successful!',
            description: 'Your account has been upgraded to the Pro Plan.',
          });
          setLoading(false);
        },
        prefill: {
          name: user.displayName,
          email: user.email,
        },
        theme: {
          color: '#8B5CF6',
        },
        modal: {
          ondismiss: function() {
            setLoading(false);
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Payment initialization failed:', error);
      toast({
        variant: 'destructive',
        title: 'Payment Error',
        description: 'Could not initialize payment. Please try again later.',
      });
      setLoading(false);
    }
  };

  return (
    <Button 
      onClick={handleUpgrade} 
      className={className} 
      disabled={loading}
    >
      {loading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Processing...
        </>
      ) : (
        <>
          <Zap className="w-4 h-4 mr-2 fill-current" />
          Upgrade to Pro
        </>
      )}
    </Button>
  );
}
