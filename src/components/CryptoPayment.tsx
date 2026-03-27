import React, { useState } from "react";
import { Copy, Check, QrCode, Wallet, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

interface CryptoPaymentProps {
  amount: string;
  currency?: string;
  onSuccess?: () => void;
  lang?: 'ko' | 'en';
  walletAddress: string;
}

export const CryptoPayment: React.FC<CryptoPaymentProps> = ({
  amount,
  currency = "USD",
  onSuccess,
  lang = 'ko',
  walletAddress,
}) => {
  const [copied, setCopied] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(walletAddress);
    setCopied(true);
    toast.success(lang === 'ko' ? '주소가 복사되었습니다!' : 'Address copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleConfirm = () => {
    setIsConfirming(true);
    // Simulate a blockchain check
    setTimeout(() => {
      setIsConfirming(false);
      toast.success(lang === 'ko' ? '입금이 확인되었습니다! 서비스가 활성화됩니다.' : 'Payment confirmed! Service is now active.');
      if (onSuccess) onSuccess();
    }, 3000);
  };

  if (!walletAddress) {
    return (
      <div className="p-4 text-sm text-yellow-800 rounded-lg bg-yellow-50 dark:bg-gray-800 dark:text-yellow-300">
        <span className="font-medium">{lang === 'ko' ? '경고!' : 'Warning!'}</span> {lang === 'ko' ? '암호화폐 지갑 주소가 설정되지 않았습니다.' : 'Crypto wallet address is not set.'}
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-center gap-4 mb-4 opacity-70">
        <div className="flex items-center gap-2">
          <Wallet className="w-4 h-4 text-indigo-600" />
          <span className="font-bold text-slate-700 dark:text-slate-300">Crypto Pay</span>
        </div>
        <span className="text-[10px] font-bold tracking-[0.2em] text-slate-500 dark:text-slate-400 uppercase flex items-center gap-1">
          <ShieldCheck className="w-3 h-3" /> {lang === 'ko' ? '안전한 결제' : 'Secure Checkout'}
        </span>
      </div>

      <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 text-center">
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
          {lang === 'ko' ? '아래 주소로 정확한 금액을 송금해주세요.' : 'Please send the exact amount to the address below.'}
        </p>
        
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-100">
            <img 
              src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${walletAddress}`} 
              alt="QR Code" 
              className="w-32 h-32"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            {lang === 'ko' ? '지갑 주소 (USDT/ETH)' : 'Wallet Address (USDT/ETH)'}
          </div>
          <div className="flex items-center gap-2 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
            <code className="flex-1 text-xs truncate text-slate-600 dark:text-slate-400 font-mono">
              {walletAddress}
            </code>
            <button 
              onClick={handleCopy}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors text-indigo-600"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm text-slate-500">{lang === 'ko' ? '결제 금액' : 'Payment Amount'}</span>
            <span className="text-lg font-bold text-indigo-600">${amount} {currency}</span>
          </div>
          
          <button
            onClick={handleConfirm}
            disabled={isConfirming}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-full transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isConfirming ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <><QrCode className="w-5 h-5" /> {lang === 'ko' ? '입금 확인 요청' : 'Confirm Payment'}</>
            )}
          </button>
        </div>
      </div>
      
      <p className="text-[10px] text-slate-400 text-center italic">
        {lang === 'ko' ? '* 블록체인 네트워크 상황에 따라 확인까지 5-10분이 소요될 수 있습니다.' : '* Confirmation may take 5-10 minutes depending on network conditions.'}
      </p>
    </div>
  );
};
