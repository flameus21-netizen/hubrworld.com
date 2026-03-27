import React, { useState } from 'react';
import { Check, Sparkles, CreditCard, Wallet } from 'lucide-react';
import { motion } from 'motion/react';

export function PricingView({ lang }: { lang: 'ko' | 'en' }) {
  const [isAnnual, setIsAnnual] = useState(false);

  const t = {
    ko: {
      title: '크리에이터의 성장에 맞춘 합리적인 요금제',
      subtitle: '초기 비용 0원으로 리스크 없이 시작하고, 매출이 오르면 수수료를 낮추세요. 글로벌 진출은 Hubr AI가 돕겠습니다.',
      monthly: '월간 결제',
      annual: '연간 결제 (20% 할인 🎁)',
      starter: 'Starter (스타터)',
      starterDesc: '처음 디지털 상품 판매를 시작하는 분',
      pro: 'Pro (프로)',
      proBadge: '가장 많이 선택함',
      proDesc: '본격적으로 글로벌 수익을 창출하는 분',
      free: '₩0',
      proPrice: isAnnual ? '₩31,200' : '₩39,000',
      perMonth: '/ 월',
      feeStarter: '판매 수수료 9% + 결제 수수료',
      feePro: '판매 수수료 2% + 결제 수수료 (업계 최저 수준)',
      btnStarter: '무료로 시작하기',
      btnPro: 'Pro 14일 무료 체험하기',
      featuresStarterTitle: '디지털 판매의 기본을 모두 제공합니다.',
      featuresProTitle: 'Starter의 모든 기능에 더해:',
      featuresStarter: [
        '디지털 상품 무제한 등록',
        '나만의 스토어프론트 제공',
        'AI 상세페이지 초안 작성 (월 5회)',
        '한국어 결제 및 다운로드 지원'
      ],
      featuresPro: [
        'AI 다국어 번역 (영어, 일어 등 무제한)',
        'AI 이메일 마케팅 자동화',
        '24시간 AI 고객센터(CS) 봇 활성화',
        '내 커스텀 도메인 연결 지원',
        '매월 1,000 AI 크레딧 기본 제공'
      ],
      creditTitle: '⚡️ 쓴 만큼만 내는 합리적인 AI 크레딧',
      creditDesc: '글로벌 번역, 24시간 CS 답변, 이메일 작성 등 Hubr의 강력한 AI 기능은 \'크레딧\'으로 작동합니다. 부족할 때마다 커피 한 잔 값으로 충전하세요.',
      credit1000: '1,000 크레딧 충전',
      credit1000Price: '₩9,900',
      credit5000: '5,000 크레딧 충전',
      credit5000Badge: '20% 보너스',
      credit5000Price: '₩39,000',
      creditInfo1: '상품 1개 다국어 완벽 번역 = 50 크레딧',
      creditInfo2: 'AI 고객 문의 자동 답변 1건 = 1 크레딧',
      creditInfo3: '홍보 이메일 캠페인 1회 발송 = 10 크레딧',
      faqTitle: '자주 묻는 질문',
      faq1Q: '결제 수수료는 별도인가요?',
      faq1A: '네, 카드사 및 PG사에 지불하는 기본 결제망 수수료(약 3%)는 별도로 부과됩니다. Hubr는 플랫폼 이용에 대한 수수료(Starter 9%, Pro 2%)만 수취합니다.',
      faq2Q: '언제 Pro 플랜으로 업그레이드하는 것이 좋나요?',
      faq2A: '월 매출이 약 60만 원을 넘어가기 시작하면, 수수료를 2%로 낮추는 Pro 플랜을 이용하시는 것이 수학적으로 훨씬 이득입니다. 또한 글로벌 판매를 시작하고 싶을 때 업그레이드하세요!',
      faq3Q: 'AI 크레딧은 이월되나요?',
      faq3A: 'Pro 플랜에서 매월 기본 제공되는 크레딧은 당월 소멸되지만, 추가로 결제하여 충전하신 크레딧은 평생 이월되어 언제든 사용하실 수 있습니다.',
      buy: '충전'
    },
    en: {
      title: 'Reasonable Pricing for Creator Growth',
      subtitle: 'Start with zero risk and lower your fees as your revenue grows. Hubr AI will help you expand globally.',
      monthly: 'Monthly',
      annual: 'Annually (Save 20% 🎁)',
      starter: 'Starter',
      starterDesc: 'For those just starting to sell digital products',
      pro: 'Pro',
      proBadge: 'Most Popular',
      proDesc: 'For those generating serious global revenue',
      free: '$0',
      proPrice: isAnnual ? '$24' : '$29',
      perMonth: '/ month',
      feeStarter: '9% transaction fee + payment processing',
      feePro: '2% transaction fee + payment processing (Industry lowest)',
      btnStarter: 'Start for Free',
      btnPro: 'Start 14-Day Free Trial',
      featuresStarterTitle: 'All the basics of digital selling included.',
      featuresProTitle: 'Everything in Starter, plus:',
      featuresStarter: [
        'Unlimited digital products',
        'Your own storefront',
        'AI product description drafts (5/month)',
        'Global payments via PayPal'
      ],
      featuresPro: [
        'Unlimited AI multi-language translation',
        'AI email marketing automation',
        '24/7 AI customer support bot',
        'Custom domain support',
        '1,000 AI credits included monthly'
      ],
      creditTitle: '⚡️ Pay-as-you-go AI Credits',
      creditDesc: 'Hubr\'s powerful AI features like global translation, 24/7 CS, and email drafting run on \'credits\'. Recharge for the price of a coffee whenever you need more.',
      credit1000: '1,000 Credits',
      credit1000Price: '$9',
      credit5000: '5,000 Credits',
      credit5000Badge: '20% Bonus',
      credit5000Price: '$39',
      creditInfo1: 'Perfect multi-language translation for 1 product = 50 credits',
      creditInfo2: '1 automated AI customer support reply = 1 credit',
      creditInfo3: '1 promotional email campaign send = 10 credits',
      buy: 'Buy',
      faqTitle: 'Frequently Asked Questions',
      faq1Q: 'Are payment processing fees separate?',
      faq1A: 'Yes, standard payment gateway fees (approx. 3%) charged by card companies and PG providers are separate. Hubr only takes the platform fee (Starter 9%, Pro 2%).',
      faq2Q: 'When should I upgrade to the Pro plan?',
      faq2A: 'Once your monthly revenue exceeds around $500, mathematically it\'s much more profitable to use the Pro plan to lower your fee to 2%. Also, upgrade when you want to start selling globally!',
      faq3Q: 'Do AI credits roll over?',
      faq3A: 'The monthly credits included in the Pro plan expire at the end of the month, but any additional credits you purchase will roll over forever and can be used anytime.'
    }
  };

  const cur = t[lang];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6"
        >
          {cur.title}
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-slate-600 dark:text-slate-400 mb-10"
        >
          {cur.subtitle}
        </motion.p>

        {/* Toggle */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center gap-4"
        >
          <span className={`text-sm font-medium ${!isAnnual ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>
            {cur.monthly}
          </span>
          <button 
            onClick={() => setIsAnnual(!isAnnual)}
            className="relative inline-flex h-7 w-14 items-center rounded-full bg-slate-200 dark:bg-slate-700 transition-colors focus:outline-none"
          >
            <span 
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${isAnnual ? 'translate-x-8 bg-blue-600' : 'translate-x-1'}`}
            />
          </button>
          <span className={`text-sm font-medium ${isAnnual ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500'}`}>
            {cur.annual}
          </span>
        </motion.div>
      </div>

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-20">
        {/* Starter Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col"
        >
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{cur.starter}</h3>
          <p className="text-slate-500 dark:text-slate-400 mb-6 h-12">{cur.starterDesc}</p>
          <div className="mb-6">
            <span className="text-5xl font-extrabold text-slate-900 dark:text-white">{cur.free}</span>
            <span className="text-slate-500 dark:text-slate-400 ml-2">{cur.perMonth}</span>
          </div>
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 mb-8">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.feeStarter}</p>
          </div>
          <button className="w-full py-4 px-6 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors mb-8">
            {cur.btnStarter}
          </button>
          <div className="mt-auto">
            <p className="font-semibold text-slate-900 dark:text-white mb-4">{cur.featuresStarterTitle}</p>
            <ul className="space-y-3 mb-8">
              {cur.featuresStarter.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-blue-500 shrink-0" />
                  <span className="text-slate-600 dark:text-slate-400 text-sm">{feature}</span>
                </li>
              ))}
            </ul>
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Supported Payments</p>
              <div className="flex items-center gap-3 opacity-50">
                <img src="https://www.paypalobjects.com/webstatic/mktg/logo/pp_cc_v3_216x109.png" alt="PayPal" className="h-4 grayscale" referrerPolicy="no-referrer" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" alt="Stripe" className="h-3 grayscale" referrerPolicy="no-referrer" />
                <div className="w-[1px] h-3 bg-slate-300 dark:bg-slate-700" />
                <Wallet className="w-4 h-4 text-slate-400" />
                <CreditCard className="w-4 h-4 text-slate-400" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Pro Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-slate-900 rounded-3xl p-8 border-2 border-blue-500 dark:border-indigo-500 shadow-xl relative flex flex-col"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1">
            <Sparkles className="w-4 h-4" />
            {cur.proBadge}
          </div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{cur.pro}</h3>
          <p className="text-slate-500 dark:text-slate-400 mb-6 h-12">{cur.proDesc}</p>
          <div className="mb-6">
            <span className="text-5xl font-extrabold text-slate-900 dark:text-white">{cur.proPrice}</span>
            <span className="text-slate-500 dark:text-slate-400 ml-2">{cur.perMonth}</span>
          </div>
          <div className="bg-indigo-50 dark:bg-blue-900/20 rounded-xl p-4 mb-8">
            <p className="text-sm font-medium text-blue-700 dark:text-blue-300">{cur.feePro}</p>
          </div>
          <button className="w-full py-4 px-6 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-blue-700 transition-colors mb-8 shadow-md shadow-indigo-200 dark:shadow-none">
            {cur.btnPro}
          </button>
          <div className="mt-auto">
            <p className="font-semibold text-slate-900 dark:text-white mb-4">{cur.featuresProTitle}</p>
            <ul className="space-y-3 mb-8">
              {cur.featuresPro.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-indigo-500 shrink-0" />
                  <span className="text-slate-600 dark:text-slate-400 text-sm font-medium">{feature}</span>
                </li>
              ))}
            </ul>
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Supported Payments</p>
              <div className="flex items-center gap-3 opacity-50">
                <img src="https://www.paypalobjects.com/webstatic/mktg/logo/pp_cc_v3_216x109.png" alt="PayPal" className="h-4 grayscale" referrerPolicy="no-referrer" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" alt="Stripe" className="h-3 grayscale" referrerPolicy="no-referrer" />
                <div className="w-[1px] h-3 bg-slate-300 dark:bg-slate-700" />
                <Wallet className="w-4 h-4 text-slate-400" />
                <CreditCard className="w-4 h-4 text-slate-400" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* AI Credits Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-8 md:p-12 border border-slate-200 dark:border-slate-800 mb-20"
      >
        <div className="text-center mb-10">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{cur.creditTitle}</h3>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">{cur.creditDesc}</p>
        </div>
        
        <div className="grid sm:grid-cols-2 gap-6 mb-10">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
            <div>
              <p className="font-bold text-slate-900 dark:text-white text-lg">{cur.credit1000}</p>
              <p className="text-slate-500 dark:text-slate-400">{cur.credit1000Price}</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
              {cur.buy}
            </button>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border-2 border-blue-100 dark:border-blue-900/50 flex items-center justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-blue-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 text-xs font-bold px-3 py-1 rounded-bl-lg">
              {cur.credit5000Badge}
            </div>
            <div>
              <p className="font-bold text-slate-900 dark:text-white text-lg">{cur.credit5000}</p>
              <p className="text-indigo-600 dark:text-indigo-400 font-medium">{cur.credit5000Price}</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 font-medium hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors">
              {cur.buy}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-500 dark:text-slate-400">
          <span className="bg-white dark:bg-slate-900 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700">{cur.creditInfo1}</span>
          <span className="bg-white dark:bg-slate-900 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700">{cur.creditInfo2}</span>
          <span className="bg-white dark:bg-slate-900 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700">{cur.creditInfo3}</span>
        </div>
      </motion.div>

      {/* FAQ Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto"
      >
        <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-10 text-center">{cur.faqTitle}</h3>
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800">
            <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{cur.faq1Q}</h4>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{cur.faq1A}</p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800">
            <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{cur.faq2Q}</h4>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{cur.faq2A}</p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800">
            <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{cur.faq3Q}</h4>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{cur.faq3A}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
