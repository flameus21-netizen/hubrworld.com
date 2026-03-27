import React, { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { toast } from "sonner";
import { CreditCard, ShieldCheck } from "lucide-react";

interface StripeButtonProps {
  amount: string;
  currency?: string;
  onSuccess?: () => void;
  lang?: 'ko' | 'en';
  publishableKey: string;
}

const CheckoutForm: React.FC<{ amount: string; currency: string; onSuccess?: () => void; lang: string }> = ({ amount, currency, onSuccess, lang }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) return;

    setIsProcessing(true);

    try {
      const response = await fetch("/api/stripe/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, currency }),
      });

      const { clientSecret, error: backendError } = await response.json();

      if (backendError) throw new Error(backendError);

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement) as any,
        },
      });

      if (result.error) {
        toast.error(lang === 'ko' ? `결제 실패: ${result.error.message}` : `Payment failed: ${result.error.message}`);
      } else {
        if (result.paymentIntent.status === "succeeded") {
          toast.success(lang === 'ko' ? "결제가 성공적으로 완료되었습니다!" : "Payment successful!");
          if (onSuccess) onSuccess();
        }
      }
    } catch (error: any) {
      console.error(error);
      toast.error(lang === 'ko' ? `결제 처리 중 오류가 발생했습니다: ${error.message}` : `Error processing payment: ${error.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="p-4 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800">
        <CardElement options={{
          style: {
            base: {
              fontSize: '16px',
              color: '#424770',
              '::placeholder': { color: '#aab7c4' },
            },
            invalid: { color: '#9e2146' },
          },
        }} />
      </div>
      <button
        type="submit"
        disabled={!stripe || isProcessing}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-full transition-all flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {isProcessing ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <><CreditCard className="w-5 h-5" /> {lang === 'ko' ? 'Stripe로 결제' : 'Pay with Stripe'}</>
        )}
      </button>
    </form>
  );
};

export const StripeButton: React.FC<StripeButtonProps> = ({
  amount,
  currency = "USD",
  onSuccess,
  lang = 'ko',
  publishableKey,
}) => {
  const [stripePromise, setStripePromise] = useState<any>(null);

  useEffect(() => {
    if (publishableKey) {
      setStripePromise(loadStripe(publishableKey));
    }
  }, [publishableKey]);

  if (!publishableKey) {
    return (
      <div className="p-4 text-sm text-yellow-800 rounded-lg bg-yellow-50 dark:bg-gray-800 dark:text-yellow-300">
        <span className="font-medium">{lang === 'ko' ? '경고!' : 'Warning!'}</span> {lang === 'ko' ? 'Stripe 공개 키가 없습니다.' : 'Stripe Publishable Key is missing.'}
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex items-center justify-center gap-4 mb-4 opacity-70">
        <div className="flex items-center gap-2">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" 
            alt="Stripe" 
            className="h-4 object-contain"
            referrerPolicy="no-referrer"
          />
        </div>
        <span className="text-[10px] font-bold tracking-[0.2em] text-slate-500 dark:text-slate-400 uppercase flex items-center gap-1">
          <ShieldCheck className="w-3 h-3" /> {lang === 'ko' ? '안전한 결제' : 'Secure Checkout'}
        </span>
      </div>
      {stripePromise && (
        <Elements stripe={stripePromise}>
          <CheckoutForm amount={amount} currency={currency} onSuccess={onSuccess} lang={lang} />
        </Elements>
      )}
    </div>
  );
};
