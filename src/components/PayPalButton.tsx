import React from "react";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { toast } from "sonner";

interface PayPalButtonProps {
  amount: string;
  currency?: string;
  onSuccess?: (details: any) => void;
  lang?: 'ko' | 'en';
}

export const PayPalButton: React.FC<PayPalButtonProps> = ({
  amount,
  currency = "USD",
  onSuccess,
  lang = 'ko',
}) => {
  const initialOptions = {
    clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID || "test",
    currency: currency,
    intent: "capture",
    locale: lang === 'ko' ? 'ko_KR' : 'en_US',
  };

  const createOrder = async () => {
    try {
      const response = await fetch("/api/paypal/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: amount,
          currency: currency,
        }),
      });

      const order = await response.json();
      if (order.id) {
        return order.id;
      } else {
        const errorDetail = order?.details?.[0];
        const errorMessage = errorDetail
          ? `${errorDetail.issue} ${errorDetail.description} (${order.debug_id})`
          : JSON.stringify(order);

        throw new Error(errorMessage);
      }
    } catch (error: any) {
      console.error(error);
      toast.error(lang === 'ko' ? `PayPal 결제를 시작할 수 없습니다: ${error.message}` : `Could not initiate PayPal Checkout: ${error.message}`);
      throw error;
    }
  };

  const onApprove = async (data: any, actions: any) => {
    try {
      const response = await fetch("/api/paypal/capture-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderID: data.orderID,
        }),
      });

      const orderData = await response.json();
      const errorDetail = orderData?.details?.[0];

      if (errorDetail?.issue === "INSTRUMENT_DECLINED") {
        return actions.restart();
      } else if (errorDetail) {
        throw new Error(`${errorDetail.description} (${orderData.debug_id})`);
      } else {
        console.log("Capture result", orderData);
        toast.success(lang === 'ko' ? "결제가 성공적으로 완료되었습니다!" : "Payment successful!");
        if (onSuccess) onSuccess(orderData);
      }
    } catch (error: any) {
      console.error(error);
      toast.error(lang === 'ko' ? `죄송합니다. 거래를 처리할 수 없습니다: ${error.message}` : `Sorry, your transaction could not be processed: ${error.message}`);
    }
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-center gap-4 mb-4 opacity-70 group-hover:opacity-100 transition-opacity">
        <div className="flex items-center gap-2">
          <img 
            src="https://www.paypalobjects.com/webstatic/mktg/logo/pp_cc_v3_216x109.png" 
            alt="PayPal" 
            className="h-4 object-contain"
            referrerPolicy="no-referrer"
          />
          <div className="w-[1px] h-3 bg-slate-300 dark:bg-slate-700" />
          <img 
            src="https://cdn.portone.io/logo/portone-logo-color.png" 
            alt="PortOne" 
            className="h-3 object-contain"
            referrerPolicy="no-referrer"
          />
        </div>
        <span className="text-[10px] font-bold tracking-[0.2em] text-slate-500 dark:text-slate-400 uppercase">
          {lang === 'ko' ? '안전한 결제' : 'Secure Checkout'}
        </span>
      </div>
      {!import.meta.env.VITE_PAYPAL_CLIENT_ID && (
        <div className="p-4 mb-4 text-sm text-yellow-800 rounded-lg bg-yellow-50 dark:bg-gray-800 dark:text-yellow-300" role="alert">
          <span className="font-medium">{lang === 'ko' ? '경고!' : 'Warning!'}</span> {lang === 'ko' ? 'PayPal 클라이언트 ID가 없습니다. 환경 변수에 VITE_PAYPAL_CLIENT_ID를 설정해주세요.' : 'PayPal Client ID is missing. Please set VITE_PAYPAL_CLIENT_ID in your environment.'}
        </div>
      )}
      <PayPalScriptProvider options={initialOptions}>
        <PayPalButtons
          style={{ layout: "vertical", shape: "pill", label: "pay" }}
          createOrder={createOrder}
          onApprove={onApprove}
          onError={(err) => {
            console.error("PayPal Buttons Error:", err);
            toast.error(lang === 'ko' ? `PayPal 버튼 오류가 발생했습니다. 콘솔을 확인해주세요.` : `PayPal Buttons error occurred. Please check console.`);
          }}
        />
      </PayPalScriptProvider>
    </div>
  );
};
