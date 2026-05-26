'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { createUpgradeOrder } from '@/app/actions/razorpay-actions';
import { useUser, useFirestore } from '@/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { Loader2, Zap } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

declare global {
  interface Window {
    Razorpay: any;
  }
}

interface UpgradeButtonProps {
  className?: string;
  plan?: 'pro' | 'max';
}

export function UpgradeButton({ className, plan = 'pro' }: UpgradeButtonProps) {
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

    if (typeof window.Razorpay === 'undefined') {
      toast({
        variant: 'destructive',
        title: 'Payment System Offline',
        description: 'The payment gateway is still loading. Please wait a moment and try again.',
      });
      return;
    }

    setLoading(true);

    try {
      const order = await createUpgradeOrder(plan);

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_StxqxQEr6lQgEy',
        amount: order.amount,
        currency: order.currency,
        name: 'Monitorix AI',
        description: `${plan.charAt(0).toUpperCase() + plan.slice(1)} Plan Subscription`,
        order_id: order.id,
        handler: async function (response: any) {
          const userRef = doc(db, 'users', user.uid);
          await setDoc(userRef, {
            subscription: plan,
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            updatedAt: serverTimestamp(),
          }, { merge: true });

          toast({
            title: 'Upgrade Successful!',
            description: `Your account has been upgraded to the ${plan.toUpperCase()} Plan.`,
          });
          setLoading(false);
          // Optional: Refresh page or redirect to dashboard
          window.location.href = '/dashboard';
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
    } catch (error: any) {
      console.error('Payment initialization failed:', error);
      toast({
        variant: 'destructive',
        title: 'Payment Error',
        description: error.message || 'Could not initialize payment. Please try again later.',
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
          <Zap className={cn("w-4 h-4 mr-2", plan === 'max' ? "fill-yellow-400 text-yellow-400" : "fill-current")} />
          {plan === 'max' ? 'Get Max Plan' : 'Upgrade to Pro'}
        </>
      )}
    </Button>
  );
}
