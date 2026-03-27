import React, { useState, useEffect } from 'react';
import { ShoppingCart, Zap, Globe, Shield, CreditCard, Mail, MessageSquare, ArrowRight, CheckCircle2, Activity, Bot, Terminal, Settings, Database, Save, Send, X, TrendingUp, BarChart3, PieChart, Sparkles, Star, Languages, Users, ThumbsUp, AlertCircle, Trash2, Receipt, Wallet, Calculator, Megaphone, Target, Layout, UserCircle, Award, BookOpen, Moon, Sun, Copy, Check, ArrowUp, Mic, ShoppingBag, Plus, Download, Upload, Bell, Calendar, AlertTriangle, MapPin, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Toaster, toast } from 'sonner';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { PayPalButton } from './components/PayPalButton';
import { StripeButton } from './components/StripeButton';
import { CryptoPayment } from './components/CryptoPayment';
import { VoiceAssistant } from './components/VoiceAssistant';
import { PricingView } from './components/Pricing';
import { CreatorMap } from './components/CreatorMap';
import { Logo } from './components/Logo';

export default function App() {
  const [view, setView] = useState<'storefront' | 'admin' | 'pricing'>('storefront');
  const lang = 'ko';
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // Admin state
  const [healthResults, setHealthResults] = useState<any[] | null>(null);
  const [isCheckingHealth, setIsCheckingHealth] = useState(false);
  const [agentResults, setAgentResults] = useState<any | null>(null);
  const [isRunningAgents, setIsRunningAgents] = useState(false);
  
  // Super Agent Orchestrator state
  const [orchestrationTask, setOrchestrationTask] = useState('');
  const [isOrchestrating, setIsOrchestrating] = useState(false);
  const [orchestrationResult, setOrchestrationResult] = useState<any>(null);
  const [selectedAgent, setSelectedAgent] = useState<'product' | 'support' | 'all'>('all');
  const [agentParams, setAgentParams] = useState('');
  
  // AI Lead Generation state
  const [isSearchingLeads, setIsSearchingLeads] = useState(false);
  const [leadResults, setLeadResults] = useState<any[]>([]);
  const [leadKeyword, setLeadKeyword] = useState('Notion template');
  const [leadPlatform, setLeadPlatform] = useState('YouTube');

  // Waitlist state
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const [isSubmittingWaitlist, setIsSubmittingWaitlist] = useState(false);
  const [waitlistSuccess, setWaitlistSuccess] = useState(false);
  const [waitlistRank, setWaitlistRank] = useState(0);
  const [referralCode, setReferralCode] = useState('');

  // Config state
  const [config, setConfig] = useState({
    supabaseUrl: '',
    supabaseKey: '',
    anthropicKey: '',
    portoneId: '',
    paypalClientId: '',
    paypalClientSecret: '',
    paypalApiUrl: 'https://api-m.sandbox.paypal.com',
    stripePublishableKey: '',
    stripeSecretKey: '',
    cryptoWalletAddress: ''
  });
  const [isSavingConfig, setIsSavingConfig] = useState(false);
  const [configSaved, setConfigSaved] = useState(false);
  const [isTestingPayPal, setIsTestingPayPal] = useState(false);
  const [isTestingStripe, setIsTestingStripe] = useState(false);
  const [selectedPaymentMethods, setSelectedPaymentMethods] = useState<Record<string, 'paypal' | 'stripe' | 'crypto'>>({});

  // AI Copywriter state
  const [productName, setProductName] = useState('');
  const [productFeatures, setProductFeatures] = useState('');
  const [generatedCopy, setGeneratedCopy] = useState('');
  const [isGeneratingCopy, setIsGeneratingCopy] = useState(false);

  // AI Image Generator state
  const [imageStyle, setImageStyle] = useState('Modern, Minimalist, Tech');
  const [generatedImage, setGeneratedImage] = useState('');
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  // AI Chatbot state
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'model', text: string }[]>([]);
  const [userMessage, setUserMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isVoiceAssistantOpen, setIsVoiceAssistantOpen] = useState(false);

  // AI Sales Analysis state
  const [salesAnalysis, setSalesAnalysis] = useState<any>(null);
  const [isAnalyzingSales, setIsAnalyzingSales] = useState(false);
  const [mockSalesData] = useState([
    { date: '2026-01', sales: 1200, orders: 45 },
    { date: '2026-02', sales: 1900, orders: 72 },
    { date: '2026-03', sales: 1500, orders: 58 },
    { date: '2026-04', sales: 2400, orders: 89 },
    { date: '2026-05', sales: 3100, orders: 112 },
    { date: '2026-06', sales: 2800, orders: 98 },
  ]);

  // AI Recommendation state
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [isRecommending, setIsRecommending] = useState(false);

  // Global Expansion state
  const [isTranslating, setIsTranslating] = useState(false);
  const [targetLang, setTargetLang] = useState('English');
  const [translationSuccess, setTranslationSuccess] = useState(false);
  const [globalStrategy, setGlobalStrategy] = useState<string | null>(null);

  // AI Community Management state
  const [isModerating, setIsModerating] = useState(false);
  const [moderationResults, setModerationResults] = useState<any[]>([]);
  const [communityPosts] = useState([
    { id: '1', author: 'Alex', content: 'This Notion template changed my life! So easy to use.', date: '2 hours ago' },
    { id: '2', author: 'Sam', content: 'I am having trouble downloading the file. Can someone help?', date: '5 hours ago' },
    { id: '3', author: 'CryptoBot', content: 'CLICK HERE FOR FREE BITCOIN!!! 🚀🚀🚀', date: '10 hours ago' },
    { id: '4', author: 'Jordan', content: 'The AI copywriting guide is okay, but could use more examples.', date: '1 day ago' }
  ]);

  // Product Management state
  const [products, setProducts] = useState<any[]>([
    { id: '1', name: 'Notion Master Template', price: '9.99', category: 'Productivity', description: 'The ultimate system to organize your life and work.', features: '24/7 automation, Notion sync, AI support' },
    { id: '2', name: 'AI Copywriting Guide', price: '15.00', category: 'Marketing', description: 'Master the art of AI-powered copywriting.', features: 'Prompt engineering, Sales psychology, Content strategy' }
  ]);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    category: 'Productivity',
    features: '',
    description: '',
    image: ''
  });

  // AI Tax & Settlement state
  const [isAnalyzingTax, setIsAnalyzingTax] = useState(false);
  const [taxAnalysis, setTaxAnalysis] = useState<any>(null);

  // AI Marketing Campaign state
  const [campaignProductName, setCampaignProductName] = useState('');
  const [campaignTargetAudience, setCampaignTargetAudience] = useState('');
  const [campaignGoal, setCampaignGoal] = useState('Sales Growth');
  const [isGeneratingCampaign, setIsGeneratingCampaign] = useState(false);
  const [campaignResult, setCampaignResult] = useState<any>(null);

  // AI Personal Branding state
  const [creatorName, setCreatorName] = useState('');
  const [creatorNiche, setCreatorNiche] = useState('');
  const [creatorValues, setCreatorValues] = useState('');
  const [isGeneratingBranding, setIsGeneratingBranding] = useState(false);
  const [brandingResult, setBrandingResult] = useState<any>(null);

  // AI 30-Day Content Calendar state
  const [isGeneratingCalendar, setIsGeneratingCalendar] = useState(false);
  const [calendarResult, setCalendarResult] = useState<any[]>([]);

  // AI Review Sentiment Analysis state
  const [isAnalyzingReviews, setIsAnalyzingReviews] = useState(false);
  const [reviewAnalysisResults, setReviewAnalysisResults] = useState<any[]>([]);

  // Notification Center state
  const [notifications, setNotifications] = useState<{ id: string, title: string, type: 'info' | 'success' | 'warning', time: string }[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);

  // Currency Switcher state
  const [currency, setCurrency] = useState<'KRW' | 'USD' | 'JPY'>('KRW');
  const exchangeRates = { KRW: 1, USD: 0.00075, JPY: 0.11 };

  // Setup Wizard / Diagnosis state
  const [missingKeys, setMissingKeys] = useState<string[]>([]);
  const [showSetupWizard, setShowSetupWizard] = useState(false);

  // Convenience features state
  const [darkMode, setDarkMode] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    if (view === 'admin') {
      fetch('/api/admin/config')
        .then(res => res.json())
        .then(data => {
          setConfig(data);
          // Self-diagnosis
          const missing = [];
          if (!process.env.GEMINI_API_KEY) missing.push('Gemini API Key');
          if (!import.meta.env.VITE_GOOGLE_MAPS_API_KEY) missing.push('Google Maps API Key');
          setMissingKeys(missing);
          if (missing.length > 0) setShowSetupWizard(true);
        })
        .catch(console.error);
    }
  }, [view]);

  const addNotification = (title: string, type: 'info' | 'success' | 'warning' = 'info') => {
    const newNotif = {
      id: Date.now().toString(),
      title,
      type,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setNotifications(prev => [newNotif, ...prev].slice(0, 10));
  };

  const formatPrice = (price: string | number) => {
    const numPrice = typeof price === 'string' ? parseFloat(price) : price;
    if (currency === 'KRW') return `₩${(numPrice * 1000).toLocaleString()}`;
    if (currency === 'USD') return `$${(numPrice * 1000 * exchangeRates.USD).toFixed(2)}`;
    if (currency === 'JPY') return `¥${(numPrice * 1000 * exchangeRates.JPY).toFixed(0)}`;
    return price;
  };

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    // Simulate payment API call
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutSuccess(true);
      addNotification('결제가 성공적으로 완료되었습니다!', 'success');
    }, 1500);
  };

  const handleHealthCheck = async () => {
    setIsCheckingHealth(true);
    try {
      const res = await fetch('/api/admin/health');
      const data = await res.json();
      setHealthResults(data.results || []);
    } catch (e) {
      console.error(e);
    } finally {
      setIsCheckingHealth(false);
    }
  };

  const handleRunAgents = async () => {
    setIsRunningAgents(true);
    try {
      const body: any = {};
      if (selectedAgent !== 'all') {
        body.agent = selectedAgent;
        if (agentParams) {
          try {
            body.params = JSON.parse(agentParams);
          } catch (e) {
            body.params = { query: agentParams }; // Fallback to string as query
          }
        }
      }
      
      const res = await fetch('/api/admin/test-agents', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: Object.keys(body).length > 0 ? JSON.stringify(body) : undefined
      });
      const data = await res.json();
      setAgentResults(data);
      toast.success('에이전트 실행이 완료되었습니다!');
    } catch (e) {
      console.error(e);
      toast.error('에이전트 실행에 실패했습니다');
    } finally {
      setIsRunningAgents(false);
    }
  };

  const handleOrchestrate = async () => {
    if (!orchestrationTask.trim()) return;
    setIsOrchestrating(true);
    setOrchestrationResult(null);
    try {
      const res = await fetch('/api/admin/agent/orchestrate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task: orchestrationTask })
      });
      const data = await res.json();
      setOrchestrationResult(data);
      toast.success('오케스트레이션이 완료되었습니다!');
    } catch (e) {
      console.error(e);
      toast.error('오케스트레이션에 실패했습니다');
    } finally {
      setIsOrchestrating(false);
    }
  };

  const handleSearchLeads = async () => {
    if (!leadKeyword.trim()) return;
    setIsSearchingLeads(true);
    // Simulate AI searching and extracting leads
    setTimeout(() => {
      setLeadResults([
        { id: 1, name: 'Productivity Pete', platform: leadPlatform, niche: leadKeyword, followers: '125K', email: 'hello@pete.com' },
        { id: 2, name: 'AI Art Daily', platform: leadPlatform, niche: leadKeyword, followers: '45K', email: 'collab@aiart.io' },
        { id: 3, name: 'Design System Pro', platform: leadPlatform, niche: leadKeyword, followers: '89K', email: 'contact@designpro.dev' },
      ]);
      setIsSearchingLeads(false);
      toast.success('크리에이터 리스트 수집 완료!');
    }, 2500);
  };

  const handleJoinWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waitlistEmail) return;
    setIsSubmittingWaitlist(true);
    setTimeout(() => {
      setIsSubmittingWaitlist(false);
      setWaitlistSuccess(true);
      setWaitlistRank(Math.floor(Math.random() * 500) + 1000);
      setReferralCode(Math.random().toString(36).substring(2, 8).toUpperCase());
      toast.success('초대장 신청이 완료되었습니다!');
    }, 1500);
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast.success('클립보드에 복사되었습니다!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingConfig(true);
    try {
      await fetch('/api/admin/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config)
      });
      setConfigSaved(true);
      toast.success(cur.saved);
      toast.info(cur.restartRequired, { duration: 5000 });
      setTimeout(() => setConfigSaved(false), 3000);
    } catch (e) {
      console.error(e);
      toast.error('설정 저장에 실패했습니다');
    } finally {
      setIsSavingConfig(false);
    }
  };

  const handleTestPayPal = async () => {
    setIsTestingPayPal(true);
    try {
      const response = await fetch('/api/admin/paypal/test', {
        method: 'POST',
      });
      const data = await response.json();
      if (data.success) {
        toast.success('PayPal 인증에 성공했습니다!');
      } else {
        throw new Error(data.error);
      }
    } catch (e: any) {
      console.error(e);
      toast.error(lang === 'ko' ? `PayPal 인증 실패: ${e.message}` : `PayPal Auth Failed: ${e.message}`);
    } finally {
      setIsTestingPayPal(false);
    }
  };

  const handleTestStripe = async () => {
    setIsTestingStripe(true);
    try {
      const response = await fetch('/api/admin/stripe/test', {
        method: 'POST',
      });
      const data = await response.json();
      if (data.success) {
        toast.success('Stripe 인증에 성공했습니다!');
      } else {
        throw new Error(data.error);
      }
    } catch (e: any) {
      console.error(e);
      toast.error(lang === 'ko' ? `Stripe 인증 실패: ${e.message}` : `Stripe Auth Failed: ${e.message}`);
    } finally {
      setIsTestingStripe(false);
    }
  };

  const handleGenerateCopy = async () => {
    if (!productName || !productFeatures) return;
    setIsGeneratingCopy(true);
    try {
      const { generateProductCopy } = await import('./lib/gemini');
      const copy = await generateProductCopy(productName, productFeatures, lang);
      setGeneratedCopy(copy || '');
      toast.success('카피가 생성되었습니다!');
    } catch (e) {
      console.error(e);
      toast.error('카피 생성에 실패했습니다');
    } finally {
      setIsGeneratingCopy(false);
    }
  };

  const handleGenerateCopyForNewProduct = async () => {
    if (!newProduct.name || !newProduct.features) {
      toast.error('제품명과 특징을 입력해주세요');
      return;
    }
    setIsGeneratingCopy(true);
    try {
      const { generateProductCopy } = await import('./lib/gemini');
      const copy = await generateProductCopy(newProduct.name, newProduct.features, lang);
      setNewProduct(prev => ({ ...prev, description: copy || '' }));
      toast.success('AI가 설명을 생성했습니다!');
    } catch (e) {
      console.error(e);
      toast.error('설명 생성에 실패했습니다');
    } finally {
      setIsGeneratingCopy(false);
    }
  };

  const handleGenerateImageForNewProduct = async () => {
    if (!newProduct.name) {
      toast.error('제품명을 입력해주세요');
      return;
    }
    setIsGeneratingImage(true);
    try {
      const { generatePromoImage } = await import('./lib/gemini');
      const imageUrl = await generatePromoImage(newProduct.name, 'Modern, Minimalist');
      setNewProduct(prev => ({ ...prev, image: imageUrl || '' }));
      toast.success('AI가 이미지를 생성했습니다!');
    } catch (e) {
      console.error(e);
      toast.error('이미지 생성에 실패했습니다');
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error('이미지 크기는 2MB를 초과할 수 없습니다');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      callback(reader.result as string);
      toast.success('이미지가 업로드되었습니다');
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateImageForProduct = async (id: string, name: string) => {
    setIsGeneratingImage(true);
    try {
      const { generatePromoImage } = await import('./lib/gemini');
      const imageUrl = await generatePromoImage(name, 'Modern, Minimalist');
      setProducts(prev => prev.map(p => p.id === id ? { ...p, image: imageUrl || '' } : p));
      toast.success('AI가 이미지를 생성했습니다!');
    } catch (e) {
      console.error(e);
      toast.error('이미지 생성에 실패했습니다');
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price) return;
    const product = {
      ...newProduct,
      id: Date.now().toString()
    };
    setProducts(prev => [product, ...prev]);
    setIsAddingProduct(false);
    setNewProduct({ name: '', price: '', category: 'Productivity', features: '', description: '', image: '' });
    toast.success('상품이 추가되었습니다!');
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    toast.success('상품이 삭제되었습니다');
  };

  const handleGenerateImage = async () => {
    if (!productName) return;
    setIsGeneratingImage(true);
    try {
      const { generatePromoImage } = await import('./lib/gemini');
      const imageUrl = await generatePromoImage(productName, imageStyle);
      setGeneratedImage(imageUrl || '');
      toast.success('이미지가 생성되었습니다!');
    } catch (e) {
      console.error(e);
      toast.error('이미지 생성에 실패했습니다');
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handleSendMessage = async () => {
    if (!userMessage.trim()) return;
    
    const newMessages = [...chatMessages, { role: 'user' as const, text: userMessage }];
    setChatMessages(newMessages);
    setUserMessage('');
    setIsTyping(true);

    try {
      const { chatWithAI } = await import('./lib/gemini');
      const history = chatMessages.map(m => ({ role: m.role, parts: [{ text: m.text }] }));
      const context = `Store Name: Hubr. Products: ${productName}. Features: ${productFeatures}. Policies: Digital products are non-refundable after download. Language: ${lang === 'ko' ? 'Korean' : 'English'}. Please respond in ${lang === 'ko' ? 'Korean' : 'English'}.`;
      const response = await chatWithAI(userMessage, history, context);
      setChatMessages([...newMessages, { role: 'model' as const, text: response || '' }]);
    } catch (e) {
      console.error(e);
      toast.error('챗봇 오류가 발생했습니다');
    } finally {
      setIsTyping(false);
    }
  };

  const handleAnalyzeSales = async () => {
    setIsAnalyzingSales(true);
    try {
      const { analyzeSalesData } = await import('./lib/gemini');
      const analysis = await analyzeSalesData(mockSalesData);
      setSalesAnalysis(analysis);
      toast.success('매출 분석이 완료되었습니다!');
    } catch (e) {
      console.error(e);
      toast.error('분석에 실패했습니다');
    } finally {
      setIsAnalyzingSales(false);
    }
  };

  const handleGetRecommendations = async () => {
    setIsRecommending(true);
    try {
      const { recommendProducts } = await import('./lib/gemini');
      const userInterests = "productivity, marketing, automation";
      const recs = await recommendProducts(userInterests, products);
      setRecommendations(recs);
      toast.success('추천 상품을 찾았습니다!');
    } catch (e) {
      console.error(e);
      toast.error('추천에 실패했습니다');
    } finally {
      setIsRecommending(false);
    }
  };

  const handleGlobalExpansion = async () => {
    setIsTranslating(true);
    setTranslationSuccess(false);
    try {
      const { translateContent } = await import('./lib/gemini');
      
      // Simulate translating main components
      const strategyPrompt = `Provide a 3-point global market entry strategy for a digital product store expanding into the ${targetLang} speaking market.`;
      const strategy = await translateContent(strategyPrompt, targetLang);
      setGlobalStrategy(strategy);
      setTranslationSuccess(true);
      toast.success(cur.translationSuccessMsg);
      
      // In a real app, we would update the 't' object or state-based translations
    } catch (e) {
      console.error(e);
      toast.error('번역에 실패했습니다');
    } finally {
      setIsTranslating(false);
    }
  };

  const handleModerateCommunity = async () => {
    setIsModerating(true);
    try {
      const { manageCommunity } = await import('./lib/gemini');
      const results = await manageCommunity(communityPosts);
      setModerationResults(results);
      toast.success('커뮤니티 관리가 완료되었습니다!');
    } catch (e) {
      console.error(e);
      toast.error('커뮤니티 관리에 실패했습니다');
    } finally {
      setIsModerating(false);
    }
  };

  const handleAnalyzeTax = async () => {
    setIsAnalyzingTax(true);
    try {
      const { analyzeTaxAndSettlement } = await import('./lib/gemini');
      const results = await analyzeTaxAndSettlement(mockSalesData);
      setTaxAnalysis(results);
      toast.success('세무 분석이 완료되었습니다!');
    } catch (e) {
      console.error(e);
      toast.error('세무 분석에 실패했습니다');
    } finally {
      setIsAnalyzingTax(false);
    }
  };

  const handleGenerateCampaign = async () => {
    setIsGeneratingCampaign(true);
    try {
      const { generateMarketingCampaign } = await import('./lib/gemini');
      const result = await generateMarketingCampaign(campaignProductName, campaignTargetAudience, campaignGoal);
      setCampaignResult(result);
      toast.success('캠페인이 설계되었습니다!');
    } catch (e) {
      console.error(e);
      toast.error('캠페인 생성에 실패했습니다');
    } finally {
      setIsGeneratingCampaign(false);
    }
  };

  const handleGenerateBranding = async () => {
    setIsGeneratingBranding(true);
    try {
      const { generateBrandingStrategy } = await import('./lib/gemini');
      const result = await generateBrandingStrategy(creatorName, creatorNiche, creatorValues);
      setBrandingResult(result);
      addNotification('퍼스널 브랜딩 전략이 생성되었습니다', 'success');
    } catch (e) {
      console.error(e);
      toast.error('브랜딩 전략 생성에 실패했습니다');
    } finally {
      setIsGeneratingBranding(false);
    }
  };

  const handleGenerateCalendar = async (pName: string, pNiche: string) => {
    setIsGeneratingCalendar(true);
    try {
      const { generateContentCalendar } = await import('./lib/gemini');
      const result = await generateContentCalendar(pName, pNiche, lang);
      setCalendarResult(result);
      addNotification('30일 콘텐츠 캘린더가 생성되었습니다', 'success');
    } catch (e) {
      console.error(e);
      toast.error('캘린더 생성에 실패했습니다');
    } finally {
      setIsGeneratingCalendar(false);
    }
  };

  const handleAnalyzeReviews = async () => {
    setIsAnalyzingReviews(true);
    try {
      const { analyzeReviewSentiment } = await import('./lib/gemini');
      const reviews = communityPosts.map(p => ({ reviewId: p.id, content: p.content }));
      const results = await analyzeReviewSentiment(reviews, lang);
      setReviewAnalysisResults(results);
      addNotification('리뷰 감성 분석이 완료되었습니다', 'success');
    } catch (e) {
      console.error(e);
      toast.error('리뷰 분석에 실패했습니다');
    } finally {
      setIsAnalyzingReviews(false);
    }
  };

  const t = {
    ko: {
      storefront: '스토어',
      admin: '관리자 대시보드',
      startSelling: '판매 시작하기',
      heroBadge: '완전 자동화 플랫폼',
      heroTitle: '디지털 상품 판매를',
      heroTitleAccent: '자동화하세요',
      heroSub: '크리에이터를 위한 궁극의 플랫폼. 글로벌 결제, 즉시 배송, AI 고객 지원, 노션 연동까지 한 번에.',
      startFree: '무료로 시작하기',
      waitlistPlaceholder: '이메일 주소를 입력하세요',
      claimPro: '평생 무료 Pro 플랜 신청하기',
      waitlistSuccessMsg: '🎉 신청이 완료되었습니다! 곧 초대장을 보내드릴게요.',
      rankLabel: '현재 대기 순위',
      rankSub: '친구를 초대하면 순위가 올라갑니다!',
      referralLabel: '나의 추천 링크',
      copyLink: '링크 복사',
      openAdmin: '관리자 대시보드 열기',
      featuresTitle: '모든 것이 자동화됩니다',
      featuresSub: '번거로운 일은 저희가 처리합니다. AI 에이전트가 24시간 당신의 비즈니스를 관리합니다.',
      feature1Title: '글로벌 결제',
      feature1Desc: '포트원과 페이팔을 통해 전 세계 결제를 수락하세요. 즉시 처리 및 자동 영수증 생성.',
      feature2Title: 'AI 고객 지원',
      feature2Desc: 'Claude AI가 고객 문의 응대, 다운로드 링크 재발송, 복잡한 이슈 에스컬레이션을 자동으로 수행합니다.',
      feature3Title: '노션 동기화',
      feature3Desc: '모든 판매 내역이 노션 데이터베이스에 즉시 동기화됩니다. 수익과 고객 정보를 실시간으로 확인하세요.',
      checkoutTitle: '결제 경험하기',
      checkoutSub: '구매 전환율을 극대화하는 매끄러운 결제 흐름을 체험해 보세요.',
      productTitle: '노션 마스터 템플릿',
      productSub: '삶과 업무를 정리하는 최고의 시스템.',
      price: '₩9,900',
      originalPrice: '₩29,000',
      featureCheck1: '즉시 디지털 다운로드',
      featureCheck2: '평생 업데이트 포함',
      featureCheck3: '프라이빗 커뮤니티 접근',
      payNow: '지금 ₩9,900 결제하기',
      processing: '처리 중...',
      paymentSuccess: '결제 성공!',
      successMsg: '다운로드 링크가 이메일로 전송되었습니다. 노션 데이터베이스가 자동으로 업데이트되었습니다.',
      securePayment: '안전한 페이팔 결제를 통해 즉시 다운로드 가능합니다.',
      adminTitle: '관리자 대시보드',
      adminSub: '터미널 접속 없이 AI 에이전트와 시스템 상태를 관리하세요.',
      productManagement: '상품 관리',
      productManagementSub: '디지털 상품을 등록하고 AI로 관리하세요.',
      addProduct: '상품 추가',
      productName: '상품명',
      productPrice: '가격',
      productCategory: '카테고리',
      productFeatures: '주요 특징',
      productDescription: '상품 설명',
      aiGenerateDesc: 'AI 설명 생성',
      saveProduct: '상품 저장',
      cancel: '취소',
      delete: '삭제',
      systemHealth: '시스템 상태',
      healthSub: 'API 연결 및 서비스 모니터링',
      runHealth: '상태 점검 실행',
      checking: '점검 중...',
      healthStart: '점검을 시작하려면 버튼을 누르세요',
      aiAgents: 'AI 에이전트',
      agentSub: '상품 생성 및 고객 지원 테스트',
      runAgents: '에이전트 테스트',
      running: '실행 중...',
      agentStart: '시뮬레이션을 시작하려면 버튼을 누르세요',
      dbSettings: '데이터베이스 및 API 설정',
      dbSub: '수파베이스 및 외부 API 연동',
      supabaseUrlLabel: '수파베이스 URL',
      supabaseKeyLabel: '수파베이스 서비스 롤 키',
      anthropicKeyLabel: 'Anthropic API 키 (Claude)',
      portoneIdLabel: 'PortOne 상점 ID',
      paypalClientIdLabel: 'PayPal 클라이언트 ID',
      paypalClientSecretLabel: 'PayPal 클라이언트 시크릿',
      paypalApiUrlLabel: 'PayPal API URL',
      paypalSandbox: '샌드박스 (테스트)',
      paypalLive: '라이브 (운영)',
      paypalEnvWarning: '주의: Client ID와 API URL의 환경(Sandbox/Live)이 일치해야 합니다.',
      stripePublishableKeyLabel: 'Stripe 공개 키 (Publishable Key)',
      stripeSecretKeyLabel: 'Stripe 비밀 키 (Secret Key)',
      cryptoWalletAddressLabel: '암호화폐 지갑 주소 (USDT/ETH)',
      testStripe: 'Stripe 연결 테스트',
      paymentMethod: '결제 수단 선택',
      stripe: 'Stripe (신용카드)',
      crypto: '암호화폐 (USDT/ETH)',
      cryptoInstructions: '아래 주소로 정확한 금액을 송금해주세요. 입금 확인 후 서비스가 활성화됩니다.',
      copyAddress: '주소 복사',
      addressCopied: '주소 복사됨!',
      payWithStripe: 'Stripe로 결제',
      payWithCrypto: '암호화폐로 결제',
      googleMapsApiKeyLabel: 'Google Maps API 키',
      testPayPal: 'PayPal 연결 테스트',
      testing: '테스트 중...',
      saveConfig: '설정 저장하기',
      saving: '저장 중...',
      saved: '성공적으로 저장되었습니다!',
      restartRequired: '변경 사항을 적용하려면 개발 서버를 재시작해주세요.',
      terms: '이용약관',
      privacy: '개인정보처리방침',
      refund: '환불정책',
      businessName: '상호명',
      representative: '대표자',
      address: '주소',
      customerCenter: '고객센터',
      email: '이메일',
      copyright: '모든 권리 보유.',
      aiCopywriter: 'AI 카피라이터',
      copywriterSub: '제품명과 특징을 입력하면 AI가 매력적인 설명을 작성합니다.',
      productNameLabel: '제품명',
      productFeaturesLabel: '주요 특징',
      generateBtn: '설정 생성하기',
      generating: '생성 중...',
      copyResult: '생성된 카피',
      copyPlaceholder: '여기에 생성된 카피가 표시됩니다.',
      productNamePlaceholder: '예: 노션 마스터 템플릿',
      productFeaturesPlaceholder: '예: 24시간 자동화, 노션 연동, AI 고객 지원',
      imageStylePlaceholder: 'Modern, Minimalist, Tech',
      campaignGoalPlaceholder: '예: 신제품 출시, 매출 증대',
      targetAudiencePlaceholder: '예: 프리랜서, 학생',
      creatorNamePlaceholder: '예: 크리에이터 알렉스',
      nichePlaceholder: '예: 노션 생산성',
      valuesPlaceholder: '예: 단순함, 효율성',
      aiImageGen: 'AI 홍보 이미지 생성',
      imageGenSub: '제품에 어울리는 소셜 미디어 홍보 이미지를 AI가 생성합니다.',
      imageStyleLabel: '이미지 스타일',
      generateImageBtn: '이미지 생성하기',
      imageResult: '생성된 이미지',
      imagePlaceholder: '이미지가 여기에 표시됩니다.',
      aiChatbot: 'AI 고객지원 챗봇',
      chatbotSub: '고객의 문의에 24시간 자동 응대하는 AI 챗봇을 설정하고 테스트합니다.',
      chatPlaceholder: '메시지를 입력하세요...',
      chatStart: '안녕하세요! Hubr 고객지원 AI입니다. 무엇을 도와드릴까요?',
      chatTest: '챗봇 테스트',
      aiSalesAnalysis: 'AI 매출 분석 및 예측',
      salesAnalysisSub: '판매 데이터를 분석하여 비즈니스 인사이트와 다음 달 매출을 예측합니다.',
      analyzeSalesBtn: '매출 분석하기',
      salesInsights: 'AI 비즈니스 인사이트',
      revenuePrediction: '다음 달 예상 매출',
      topProduct: '베스트셀러',
      growthRate: '성장률',
      recommendation: 'AI 추천 전략',
      salesTrend: '매출 트렌드',
      aiRecommendation: '당신을 위한 맞춤 추천',
      recommendationSub: 'AI가 당신의 관심사를 분석하여 가장 적합한 상품을 제안합니다.',
      getRecommendationBtn: '나를 위한 추천 보기',
      recommendedForYou: 'AI 추천 상품',
      whyRecommended: '추천 이유',
      buyNow: '구매하기',
      globalExpansion: '글로벌 시장 진출',
      globalSub: 'AI를 통해 스토어 콘텐츠를 다국어로 번역하고 글로벌 진출 전략을 수립합니다.',
      translateBtn: '스토어 번역하기',
      targetLangLabel: '대상 언어',
      translationSuccessMsg: '스토어가 성공적으로 번역되었습니다!',
      strategyInsights: 'AI 글로벌 진출 전략',
      globalStrategyPlaceholder: '언어를 선택하고 번역을 시작하세요.',
      aiCommunity: 'AI 커뮤니티 관리',
      communitySub: 'AI가 커뮤니티 게시글을 분석하여 자동 응대하고 부적절한 콘텐츠를 관리합니다.',
      moderateBtn: '커뮤니티 관리하기',
      moderationResult: 'AI 관리 결과',
      sentiment: '감정 분석',
      action: '조치',
      aiResponse: 'AI 자동 응대',
      aiTax: 'AI 세무 및 정산',
      taxSub: 'AI가 판매 데이터를 분석하여 예상 세금과 정산 금액을 계산하고 절세 팁을 제공합니다.',
      analyzeTaxBtn: '세무 분석 실행',
      totalRevenue: '총 매출액',
      estimatedTax: '예상 세금 (VAT)',
      platformFees: '플랫폼 수수료',
      netSettlement: '최종 정산 예정액',
      taxInsights: 'AI 절세 및 재무 인사이트',
      taxAnalysisPlaceholder: '판매 데이터를 분석하여 정산 정보를 확인하세요.',
      taskDescription: '과업 설명',
      aiMarketing: 'AI 마케팅 캠페인 생성기',
      marketingSub: '제품과 목표를 입력하면 AI가 실행 계획부터 소셜 미디어 포스트, 이메일까지 포함된 마케팅 캠페인을 설계합니다.',
      generateCampaignBtn: '캠페인 설계하기',
      campaignGoalLabel: '캠페인 목표',
      targetAudienceLabel: '타겟 오디언스',
      campaignResultTitle: 'AI 마케팅 캠페인 전략',
      executionPlan: '단계별 실행 계획',
      socialMediaIdeas: '소셜 미디어 포스트 아이디어',
      emailMarketing: '이메일 마케팅 초안',
      aiBranding: 'AI 퍼스널 브랜딩 에이전트',
      brandingSub: '크리에이터의 전문성과 가치관을 바탕으로 독보적인 퍼스널 브랜딩 전략을 수립합니다.',
      generateBrandingBtn: '브랜딩 전략 생성',
      creatorNameLabel: '크리에이터 이름/닉네임',
      nicheLabel: '전문 분야 (Niche)',
      valuesLabel: '핵심 가치 (Core Values)',
      brandingResultTitle: 'AI 퍼스널 브랜딩 전략',
      tagline: '브랜드 슬로건',
      brandVoice: '브랜드 보이스',
      contentPillars: '핵심 콘텐츠 기둥',
      bioDraft: '소셜 미디어 프로필 초안',
      brandingRoadmap: '30일 권위 구축 로드맵',
      aiSuperAgent: 'AI 슈퍼 에이전트 오케스트레이터',
      superAgentSub: '복잡한 비즈니스 과업을 여러 AI 에이전트가 협업하여 해결합니다.',
      orchestrateBtn: '과업 실행하기',
      orchestrating: '오케스트레이션 중...',
      orchestrationResult: '오케스트레이션 결과',
      taskPlaceholder: '예: 새로운 노션 템플릿 상품을 등록하고 시스템 상태를 점검해줘',
      agentSelectLabel: '테스트할 에이전트 선택',
      agentParamsLabel: '에이전트 파라미터 (JSON 또는 검색어)',
      agentParamsPlaceholder: '예: {"name": "New Product"} 또는 검색어',
      allAgents: '모든 에이전트 (순차 실행)',
      productAgent: '상품 생성 에이전트',
      supportAgent: '고객 지원 에이전트',
      aiLeadGen: 'AI 타겟 크리에이터 수집기',
      leadGenSub: '유튜브, 트위터 등에서 특정 키워드의 크리에이터를 검색하고 이메일을 자동 수집합니다.',
      searchKeywordLabel: '검색 키워드 (예: Notion template)',
      platformLabel: '플랫폼',
      searchLeadsBtn: '크리에이터 검색 및 수집',
      searchKeywordPlaceholder: '예: Notion template',
      searchingLeads: 'AI가 웹을 탐색하며 수집 중...',
      recommendationPlaceholder: 'AI가 당신의 취향을 분석할 준비가 되었습니다.',
      leadName: '크리에이터',
      leadPlatform: '플랫폼',
      leadNiche: '분야',
      leadEmail: '이메일',
      sendEmailBtn: '콜드 메일 보내기',
      pricing: '요금제',
      businessNameVal: '허버',
      representativeVal: '박상운',
      bizRegNo: '사업자등록번호',
      addressVal: '경기도 양주시 남면 삼육사로327번길 109-8',
      customerCenterVal: '02-1234-5678',
      emailVal: 'support@artmall.com',
      copyrightVal: '© 2026 허버.',
      aiCalendar: 'AI 30일 콘텐츠 캘린더',
      calendarSub: '상품과 니치에 맞춰 AI가 30일치 SNS 콘텐츠 계획을 수립합니다.',
      generateCalendarBtn: '캘린더 생성하기',
      aiReviewAnalysis: 'AI 리뷰 감성 분석',
      reviewAnalysisSub: '고객 리뷰를 분석하여 감성을 파악하고 AI 대응 답변을 제안합니다.',
      analyzeReviewsBtn: '리뷰 분석 실행',
      sentimentPositive: '긍정적',
      sentimentNeutral: '중립적',
      sentimentNegative: '부정적',
      suggestedResponse: 'AI 추천 답변',
      takeaway: '비즈니스 인사이트',
      notifications: '알림 센터',
      noNotifications: '새로운 알림이 없습니다.',
      setupWizardTitle: '시스템 설정 진단',
      setupWizardSub: '원활한 서비스 운영을 위해 다음 설정이 필요합니다.',
      missingKeyWarning: '일부 API 키가 설정되지 않았습니다. 기능을 사용하려면 설정을 완료하세요.',
      currency: '통화',
      campaignNameLabel: '캠페인 이름',
      subjectLabel: '제목',
      bodyLabel: '본문',
      goalSales: '매출 성장',
      goalAwareness: '브랜드 인지도',
      goalLaunch: '신규 상품 런칭',
      goalRetention: '고객 유지',
      langEnglish: '영어 (English)',
      langJapanese: '일본어 (Japanese)',
      langChinese: '중국어 (Chinese)',
      langSpanish: '스페인어 (Spanish)',
      langFrench: '프랑스어 (French)',
      actionDelete: '삭제',
      actionFlag: '플래그',
      actionApprove: '승인',
      translating: '번역 중...',
      googleMapsGuideTitle: 'Google Maps API 설정 가이드',
      googleMapsGuideSub: '글로벌 크리에이터 지도를 활성화하기 위한 단계별 안내입니다.',
      googleMapsStep1: 'Google Cloud Console에 접속하여 새 프로젝트를 생성합니다.',
      googleMapsStep2: '"API 및 서비스" > "라이브러리"에서 "Maps JavaScript API"를 검색하고 사용 설정합니다.',
      googleMapsStep3: '"사용자 인증 정보" 탭에서 "사용자 인증 정보 만들기" > "API 키"를 클릭하여 키를 생성합니다.',
      googleMapsStep4: '프로젝트 최상단에 있는 .env 파일(또는 .env.local)을 열고 아래와 같이 키를 추가합니다:',
      googleMapsStep5: '개발 서버를 재시작하면 지도가 활성화됩니다.',
    }
  };

  const cur = t.ko;

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} font-sans selection:bg-blue-100 selection:text-blue-900`}>
      <Toaster position="top-center" richColors />
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer group" onClick={() => setView('storefront')}>
            <Logo className="w-10 h-10 group-hover:scale-105 transition-transform drop-shadow-sm" />
            <span className="font-bold text-2xl tracking-tight text-slate-900 dark:text-white">Hubr</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-400">
            <button 
              onClick={() => setView('storefront')}
              className={`transition-colors ${view === 'storefront' ? 'text-blue-600 font-semibold' : 'hover:text-blue-600 dark:hover:text-blue-400'}`}
            >
              {cur.storefront}
            </button>
            <button 
              onClick={() => setView('pricing')}
              className={`transition-colors ${view === 'pricing' ? 'text-blue-600 font-semibold' : 'hover:text-blue-600 dark:hover:text-blue-400'}`}
            >
              {cur.pricing}
            </button>
            <button 
              onClick={() => setView('admin')}
              className={`transition-colors flex items-center gap-1 ${view === 'admin' ? 'text-blue-600 font-semibold' : 'hover:text-blue-600 dark:hover:text-blue-400'}`}
            >
              <Settings className="w-4 h-4" /> {cur.admin}
            </button>
          </nav>
          <div className="flex items-center gap-4">
            {/* Currency Switcher */}
            <div className="hidden sm:flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
              {(['KRW', 'USD', 'JPY'] as const).map((curr) => (
                <button
                  key={curr}
                  onClick={() => setCurrency(curr)}
                  className={`px-2 py-1 text-[10px] font-bold rounded-md transition-all ${currency === curr ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                >
                  {curr}
                </button>
              ))}
            </div>

            {/* Notification Bell */}
            <div className="relative group">
              <button className="p-2 text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors relative">
                <Bell className="w-5 h-5" />
                {notifications.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
                )}
              </button>
              
              {/* Notification Dropdown */}
              <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
                <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <h3 className="font-bold text-sm">{cur.notifications}</h3>
                  <span className="text-[10px] bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-1.5 py-0.5 rounded-full font-bold">{notifications.length}</span>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-8 text-center text-slate-400 text-xs italic">
                      {cur.noNotifications}
                    </div>
                  ) : (
                    notifications.map((n) => (
                      <div key={n.id} className="p-4 border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <div className="flex gap-3">
                          <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                            n.type === 'success' ? 'bg-green-500' : n.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                          }`} />
                          <div>
                            <p className="text-xs text-slate-900 dark:text-slate-100 font-medium leading-relaxed">{n.title}</p>
                            <span className="text-[10px] text-slate-400 mt-1 block">{n.time}</span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-slate-500 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-2 rounded-full text-sm font-medium hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors">
              {cur.startSelling}
            </button>
          </div>
        </div>
      </header>

      {/* Scroll to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-24 right-8 z-50 w-12 h-12 bg-blue-600 text-white hover:bg-blue-700 rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 transition-all"
          >
            <ArrowUp className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {view === 'storefront' ? (
        <>
          {/* Hero Section */}
          <section className="relative pt-24 pb-32 overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/abstract/1920/1080?blur=10')] opacity-5 bg-cover bg-center" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium mb-6 border border-blue-100 dark:border-blue-800">
                  <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
                  {cur.heroBadge}
                </span>
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-8 leading-tight">
                  {cur.heroTitle} <br />
                  <span className="text-blue-600 dark:text-blue-400">
                    {cur.heroTitleAccent}
                  </span>
                </h1>
                <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
                  {cur.heroSub}
                </p>
                
                {waitlistSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-md mx-auto"
                  >
                    <div className="bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 px-6 py-4 rounded-2xl mb-6 flex items-center justify-center gap-3 shadow-sm">
                      <CheckCircle2 className="w-6 h-6 flex-shrink-0" />
                      <span className="font-medium">{cur.waitlistSuccessMsg}</span>
                    </div>

                    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl p-8 shadow-xl text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 mb-4">
                        <Award className="w-8 h-8" />
                      </div>
                      <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-wider mb-2">
                        {cur.rankLabel}
                      </h3>
                      <div className="text-5xl font-black text-slate-900 dark:text-white mb-4">
                        #{waitlistRank}
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 text-sm mb-8">
                        {cur.rankSub}
                      </p>

                      <div className="space-y-3">
                        <label className="block text-left text-xs font-bold text-slate-400 uppercase ml-1">
                          {cur.referralLabel}
                        </label>
                        <div className="flex items-center gap-2 p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                          <code className="flex-1 text-xs text-blue-600 dark:text-blue-400 font-mono truncate px-2">
                            hubr.ai/join?ref={referralCode}
                          </code>
                          <button 
                            onClick={() => handleCopy(`https://hubr.ai/join?ref=${referralCode}`, 'ref-link')}
                            className="bg-white dark:bg-slate-800 p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 transition-colors"
                          >
                            {copiedId === 'ref-link' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4 text-slate-500" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleJoinWaitlist} className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto mb-6">
                    <input
                      type="email"
                      required
                      value={waitlistEmail}
                      onChange={(e) => setWaitlistEmail(e.target.value)}
                      placeholder={cur.waitlistPlaceholder}
                      className="w-full sm:w-auto flex-1 px-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all shadow-sm"
                    />
                    <button 
                      type="submit"
                      disabled={isSubmittingWaitlist}
                      className="btn-primary w-full sm:w-auto px-8 py-4 text-lg flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-70"
                    >
                      {isSubmittingWaitlist ? (
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>{cur.claimPro} <ArrowRight className="w-5 h-5" /></>
                      )}
                    </button>
                  </form>
                )}
                
                <div className="flex items-center justify-center mt-6">
                  <button 
                    onClick={() => setView('admin')}
                    className="text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white flex items-center justify-center gap-2 transition-colors"
                  >
                    <Terminal className="w-4 h-4" /> {cur.openAdmin}
                  </button>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Features / Automation Highlights */}
          <section id="automation" className="py-24 bg-white border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold mb-4">{cur.featuresTitle}</h2>
                <p className="text-slate-600 max-w-2xl mx-auto">{cur.featuresSub}</p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{cur.feature1Title}</h3>
                  <p className="text-slate-600 leading-relaxed mb-4">{cur.feature1Desc}</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                    <img 
                      src="https://www.paypalobjects.com/webstatic/mktg/logo/pp_cc_v3_216x109.png" 
                      alt="PayPal" 
                      className="h-4 grayscale group-hover:grayscale-0 transition-all"
                      referrerPolicy="no-referrer"
                    />
                    <img 
                      src="https://cdn.portone.io/logo/portone-logo-color.png" 
                      alt="PortOne" 
                      className="h-3 grayscale group-hover:grayscale-0 transition-all"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                
                <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{cur.feature2Title}</h3>
                  <p className="text-slate-600 leading-relaxed">{cur.feature2Desc}</p>
                </div>
                
                <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Zap className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{cur.feature3Title}</h3>
                  <p className="text-slate-600 leading-relaxed">{cur.feature3Desc}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Global Creator Network Section */}
          <section className="py-24 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center mb-16">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold mb-4"
                >
                  <Globe className="w-3 h-3" /> 글로벌 네트워크
                </motion.div>
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="text-4xl font-bold text-slate-900 dark:text-white mb-4"
                >
                  전 세계 크리에이터와 연결되세요
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto"
                >
                  Hubr는 국경 없는 디지털 경제를 지향합니다. 전 세계 어디서나 상품을 판매하고 글로벌 커뮤니티의 일원이 되세요.
                </motion.p>
              </div>

              <div className="grid lg:grid-cols-3 gap-12 items-center">
                <div className="lg:col-span-2">
                  <CreatorMap lang={lang} />
                </div>
                <div className="space-y-8">
                  <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
                      <Users className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  150,000+ 크리에이터
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      이미 수많은 전문가들이 Hubr를 통해 자신의 지식을 수익화하고 있습니다.
                    </p>
                  </div>
                  <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                      <Globe className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                      글로벌 결제 지원
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      PayPal과 PortOne을 통해 전 세계 어디서든 안전하게 대금을 정산받으세요.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* AI Recommendation Section */}
          <section className="py-24 bg-blue-900 text-white overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400 blur-[120px]" />
              <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-pink-400 blur-[120px]" />
            </div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                <div className="md:w-1/2 text-center md:text-left">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-blue-200 text-sm font-medium mb-6 border border-white/10">
                    <Sparkles className="w-4 h-4" />
                    {cur.aiRecommendation}
                  </span>
                  <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                    {cur.aiRecommendation}
                  </h2>
                  <p className="text-xl text-blue-100/80 mb-10 leading-relaxed">
                    {cur.recommendationSub}
                  </p>
                  <button 
                    onClick={handleGetRecommendations}
                    disabled={isRecommending}
                    className="px-8 py-4 bg-white text-blue-900 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-xl flex items-center justify-center gap-2"
                  >
                    {isRecommending ? (
                      <><div className="w-5 h-5 border-2 border-blue-900/30 border-t-blue-900 rounded-full animate-spin" /> {cur.generating}</>
                    ) : (
                      <><Bot className="w-5 h-5" /> {cur.getRecommendationBtn}</>
                    )}
                  </button>
                </div>

                <div className="md:w-1/2 w-full">
                  {recommendations.length > 0 ? (
                    <div className="grid gap-4">
                      {recommendations.map((rec, i) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, x: 50 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl hover:bg-white/15 transition-all group"
                        >
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h4 className="text-xl font-bold text-white group-hover:text-blue-200 transition-colors">{rec.name}</h4>
                              <span className="text-blue-300 text-sm font-medium">{rec.category}</span>
                            </div>
                            <div className="text-xl font-black text-white">{rec.price}</div>
                          </div>
                          <div className="mb-6">
                            <p className="text-xs font-bold text-blue-300 uppercase tracking-wider mb-2 flex items-center gap-1">
                              <Star className="w-3 h-3 fill-current" /> {cur.whyRecommended}
                            </p>
                            <p className="text-sm text-white/80 italic">"{rec.reason}"</p>
                          </div>
                          
                          <div className="space-y-3">
                            <PayPalButton 
                              amount={rec.price.replace(/[^0-9.]/g, '') || "10.00"} 
                              currency="USD" 
                              onSuccess={() => {
                        toast.success(`${rec.name} 구매가 완료되었습니다!`);
                                setCheckoutSuccess(true);
                              }} 
                              lang={lang}
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="aspect-square rounded-3xl border-2 border-dashed border-white/20 flex flex-col items-center justify-center text-blue-300/50">
                      <Sparkles className="w-16 h-16 mb-4 opacity-20" />
                      <p className="text-center px-12">{cur.recommendationPlaceholder}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Demo Product Section */}
          <section id="products" className="py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold mb-4">{cur.checkoutTitle}</h2>
                <p className="text-slate-600">{cur.checkoutSub}</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map((product) => (
                  <motion.div 
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100 flex flex-col"
                  >
                    <div className="h-48 bg-gradient-to-br from-blue-500 to-pink-600 relative">
                      <div className="absolute inset-0 bg-slate-900/10 mix-blend-overlay opacity-40 object-cover" />
                      {product.image ? (
                        <img src={product.image} alt={product.name} className="absolute inset-0 w-full h-full object-cover" referrerPolicy="no-referrer" />
                      ) : (
                        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/workspace/800/400')] mix-blend-overlay opacity-40 object-cover" />
                      )}
                      <div className="absolute inset-0 flex items-center justify-center">
                        {!product.image && <ShoppingBag className="w-12 h-12 text-white/20" />}
                      </div>
                    </div>
                    <div className="p-8 flex-1 flex flex-col">
                      <div className="mb-6">
                        <div className="flex justify-between items-start gap-4 mb-2">
                          <h3 className="text-xl font-bold">{product.name}</h3>
                          <div className="text-2xl font-bold text-blue-600">${product.price}</div>
                        </div>
                        <p className="text-slate-500 text-sm line-clamp-3">{product.description}</p>
                      </div>

                      <div className="space-y-3 mb-8 flex-1">
                        {product.features?.split(',').map((feature: string, i: number) => (
                          <div key={i} className="flex items-center gap-3 text-slate-600 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                            <span>{feature.trim()}</span>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-4">
                          <button 
                            onClick={() => setSelectedPaymentMethods(prev => ({ ...prev, [product.id]: 'paypal' }))}
                            className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${(!selectedPaymentMethods[product.id] || selectedPaymentMethods[product.id] === 'paypal') ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
                          >
                            <Activity className="w-3.5 h-3.5" />
                            PayPal
                          </button>
                          <button 
                            onClick={() => setSelectedPaymentMethods(prev => ({ ...prev, [product.id]: 'stripe' }))}
                            className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${selectedPaymentMethods[product.id] === 'stripe' ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
                          >
                            <CreditCard className="w-3.5 h-3.5" />
                            Stripe
                          </button>
                          <button 
                            onClick={() => setSelectedPaymentMethods(prev => ({ ...prev, [product.id]: 'crypto' }))}
                            className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${selectedPaymentMethods[product.id] === 'crypto' ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
                          >
                            <Wallet className="w-3.5 h-3.5" />
                            Crypto
                          </button>
                        </div>

                        {(!selectedPaymentMethods[product.id] || selectedPaymentMethods[product.id] === 'paypal') && (
                          <PayPalButton 
                            amount={product.price} 
                            currency="USD" 
                            onSuccess={() => {
                              toast.success(`${product.name} 구매가 완료되었습니다!`);
                              setCheckoutSuccess(true);
                            }} 
                            lang={lang}
                          />
                        )}

                        {selectedPaymentMethods[product.id] === 'stripe' && (
                          <StripeButton 
                            amount={product.price} 
                            currency="USD" 
                            onSuccess={() => {
                              toast.success(`${product.name} 구매가 완료되었습니다!`);
                              setCheckoutSuccess(true);
                            }} 
                            lang={lang}
                            publishableKey={config.stripePublishableKey}
                          />
                        )}

                        {selectedPaymentMethods[product.id] === 'crypto' && (
                          <CryptoPayment 
                            amount={product.price} 
                            currency="USD" 
                            onSuccess={() => {
                              toast.success(`${product.name} 구매가 완료되었습니다!`);
                              setCheckoutSuccess(true);
                            }} 
                            lang={lang}
                            walletAddress={config.cryptoWalletAddress}
                          />
                        )}

                        <p className="text-[10px] text-slate-400 text-center uppercase tracking-widest font-bold">
                          {cur.securePayment}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : view === 'pricing' ? (
        <PricingView lang={lang} />
      ) : (
        /* Admin Dashboard View */
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gradient">{cur.adminTitle}</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-2">{cur.adminSub}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Health Check Panel */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{cur.systemHealth}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{cur.healthSub}</p>
                  </div>
                </div>
                <button 
                  onClick={handleHealthCheck}
                  disabled={isCheckingHealth}
                  className="btn-primary px-4 py-2 flex items-center gap-2"
                >
                  {isCheckingHealth ? (
                    <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> {cur.checking}</>
                  ) : (
                    cur.runHealth
                  )}
                </button>
              </div>
              
              <div className="p-6 flex-1 bg-slate-900 text-slate-300 font-mono text-sm overflow-y-auto max-h-[400px]">
                {!healthResults ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-500">
                    <Terminal className="w-8 h-8 mb-3 opacity-50" />
                    <p>{cur.healthStart}</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="text-blue-400 mb-4">🩺 Hubr System Status [{new Date().toLocaleTimeString()}]</div>
                    {healthResults.map((res, i) => (
                      <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-2 border-b border-slate-800 pb-2">
                        <div className="w-40 font-semibold text-slate-200">{res.name}</div>
                        <div className={`w-24 ${
                          res.status.includes('✅') ? 'text-green-400' : 
                          res.status.includes('❌') ? 'text-red-400' : 
                          res.status.includes('⚠️') ? 'text-yellow-400' : 'text-slate-400'
                        }`}>
                          {res.status}
                        </div>
                        <div className="text-slate-500 flex-1 truncate">{res.detail}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* AI Agent Tester Panel */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 flex items-center justify-center">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{cur.aiAgents}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{cur.agentSub}</p>
                  </div>
                </div>
                <button 
                  onClick={handleRunAgents}
                  disabled={isRunningAgents}
                  className="px-4 py-2 bg-pink-600 text-white rounded-lg text-sm font-medium hover:bg-pink-700 transition-colors disabled:opacity-70 flex items-center gap-2"
                >
                  {isRunningAgents ? (
                    <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> {cur.running}</>
                  ) : (
                    cur.runAgents
                  )}
                </button>
              </div>
              
              <div className="p-6 space-y-4 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{cur.agentSelectLabel}</label>
                    <select 
                      value={selectedAgent}
                      onChange={(e: any) => setSelectedAgent(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-pink-500"
                    >
                      <option value="all">{cur.allAgents}</option>
                      <option value="product">{cur.productAgent}</option>
                      <option value="support">{cur.supportAgent}</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{cur.agentParamsLabel}</label>
                    <input 
                      type="text"
                      value={agentParams}
                      onChange={e => setAgentParams(e.target.value)}
                      placeholder={cur.agentParamsPlaceholder}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-pink-500"
                    />
                  </div>
                </div>
              </div>
              
              <div className="p-6 flex-1 bg-slate-900 text-slate-300 font-mono text-sm overflow-y-auto max-h-[400px]">
                {!agentResults ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-500">
                    <Terminal className="w-8 h-8 mb-3 opacity-50" />
                    <p>{cur.agentStart}</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {agentResults.product && (
                      <div>
                        <div className="text-pink-400 mb-2 font-bold">📦 Product Agent Result:</div>
                        {agentResults.product?.error ? (
                          <div className="text-red-400">Error: {agentResults.product.error}</div>
                        ) : (
                          <pre className="text-xs bg-slate-950 p-4 rounded-lg overflow-x-auto text-green-300 border border-slate-800">
                            {JSON.stringify(agentResults.product?.generated || agentResults.product, null, 2)}
                          </pre>
                        )}
                      </div>
                    )}
                    
                    {agentResults.support && (
                      <div>
                        <div className="text-blue-400 mb-2 font-bold">💬 Support Agent Result:</div>
                        {agentResults.support?.error ? (
                          <div className="text-red-400">Error: {agentResults.support.error}</div>
                        ) : (
                          <pre className="text-xs bg-slate-950 p-4 rounded-lg overflow-x-auto text-blue-300 border border-slate-800">
                            {JSON.stringify(agentResults.support?.generated || agentResults.support, null, 2)}
                          </pre>
                        )}
                      </div>
                    )}

                    {(!agentResults.product && !agentResults.support) && (
                      <pre className="text-xs bg-slate-950 p-4 rounded-lg overflow-x-auto text-slate-400 border border-slate-800">
                        {JSON.stringify(agentResults, null, 2)}
                      </pre>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Product Management Panel */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col md:col-span-2">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{cur.productManagement}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{cur.productManagementSub}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsAddingProduct(true)}
                  className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" /> {cur.addProduct}
                </button>
              </div>
              
              <div className="p-6">
                {isAddingProduct ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4"
                  >
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.productName}</label>
                        <input 
                          type="text" 
                          value={newProduct.name}
                          onChange={e => setNewProduct(prev => ({ ...prev, name: e.target.value }))}
                          className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.productPrice}</label>
                        <input 
                          type="text" 
                          value={newProduct.price}
                          onChange={e => setNewProduct(prev => ({ ...prev, price: e.target.value }))}
                          className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                    </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Product Image</label>
                          <div className="flex items-center gap-3">
                            <label className="text-xs flex items-center gap-1 text-blue-600 font-bold hover:text-blue-700 cursor-pointer">
                              <Upload className="w-3 h-3" />
                              {lang === 'ko' ? '이미지 업로드' : 'Upload Image'}
                              <input 
                                type="file" 
                                accept="image/*" 
                                className="hidden" 
                                onChange={(e) => handleImageUpload(e, (url) => setNewProduct(prev => ({ ...prev, image: url })))}
                              />
                            </label>
                            <button 
                              onClick={handleGenerateImageForNewProduct}
                              disabled={isGeneratingImage || !newProduct.name}
                              className="text-xs flex items-center gap-1 text-emerald-600 font-bold hover:text-emerald-700 disabled:opacity-50"
                            >
                              {isGeneratingImage ? <div className="w-3 h-3 border-2 border-emerald-600/30 border-t-emerald-600 rounded-full animate-spin" /> : <Sparkles className="w-3 h-3" />}
                              AI Generate Image
                            </button>
                          </div>
                        </div>
                        <div className="flex gap-4">
                          <input 
                            type="text" 
                            value={newProduct.image}
                            onChange={e => setNewProduct(prev => ({ ...prev, image: e.target.value }))}
                            placeholder="https://..."
                            className="flex-1 px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
                          />
                          {newProduct.image && (
                            <div className="w-12 h-12 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden bg-slate-100">
                              <img src={newProduct.image} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            </div>
                          )}
                        </div>
                      </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.productFeatures}</label>
                      <textarea 
                        value={newProduct.features}
                        onChange={e => setNewProduct(prev => ({ ...prev, features: e.target.value }))}
                        rows={2}
                        placeholder={cur.productFeaturesPlaceholder}
                        className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.productDescription}</label>
                        <button 
                          onClick={handleGenerateCopyForNewProduct}
                          disabled={isGeneratingCopy || !newProduct.name || !newProduct.features}
                          className="text-xs flex items-center gap-1 text-emerald-600 font-bold hover:text-emerald-700 disabled:opacity-50"
                        >
                          {isGeneratingCopy ? <div className="w-3 h-3 border-2 border-emerald-600/30 border-t-emerald-600 rounded-full animate-spin" /> : <Sparkles className="w-3 h-3" />}
                          {cur.aiGenerateDesc}
                        </button>
                      </div>
                      <textarea 
                        value={newProduct.description}
                        onChange={e => setNewProduct(prev => ({ ...prev, description: e.target.value }))}
                        rows={4}
                        className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                      />
                    </div>
                    <div className="flex items-center gap-3 pt-2">
                      <button 
                        onClick={handleAddProduct}
                        className="px-6 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors"
                      >
                        {cur.saveProduct}
                      </button>
                      <button 
                        onClick={() => setIsAddingProduct(false)}
                        className="px-6 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
                      >
                        {cur.cancel}
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {products.map(product => (
                      <div key={product.id} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 px-2 py-1 rounded uppercase tracking-wider">{product.category}</span>
                            <button 
                              onClick={() => handleDeleteProduct(product.id)}
                              className="text-slate-400 hover:text-red-500 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="flex items-center gap-3 mb-3">
                            {product.image ? (
                              <div className="w-12 h-12 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden shrink-0 bg-white">
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              </div>
                            ) : (
                              <div className="w-12 h-12 rounded-lg border-2 border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0 bg-slate-100/50 dark:bg-slate-800/50">
                                <Plus className="w-4 h-4 text-slate-400" />
                              </div>
                            )}
                            <div className="min-w-0">
                              <h3 className="font-bold text-slate-900 dark:text-white mb-0.5 truncate">{product.name}</h3>
                              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">{product.description}</p>
                            </div>
                          </div>
                        </div>
                          <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900 dark:text-white">${product.price}</span>
                            {!product.image && (
                              <div className="flex items-center gap-2">
                                <button 
                                  onClick={() => handleGenerateImageForProduct(product.id, product.name)}
                                  disabled={isGeneratingImage}
                                  className="text-[10px] flex items-center gap-1 text-pink-600 font-bold hover:text-pink-700 disabled:opacity-50"
                                >
                                  {isGeneratingImage ? <div className="w-2 h-2 border-2 border-pink-600/30 border-t-pink-600 rounded-full animate-spin" /> : <Sparkles className="w-2 h-2" />}
                                  {lang === 'ko' ? 'AI 생성' : 'AI Gen'}
                                </button>
                                <label className="text-[10px] flex items-center gap-1 text-blue-600 font-bold hover:text-blue-700 cursor-pointer">
                                  <Upload className="w-2 h-2" />
                                  {lang === 'ko' ? '업로드' : 'Upload'}
                                  <input 
                                    type="file" 
                                    accept="image/*" 
                                    className="hidden" 
                                    onChange={(e) => handleImageUpload(e, (url) => setProducts(prev => prev.map(p => p.id === product.id ? { ...p, image: url } : p)))}
                                  />
                                </label>
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-1 text-xs text-slate-500">
                            <Zap className="w-3 h-3" /> Digital
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* AI Lead Generation Panel */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col md:col-span-2">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{cur.aiLeadGen}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{cur.leadGenSub}</p>
                  </div>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{cur.searchKeywordLabel}</label>
                    <input
                      type="text"
                      value={leadKeyword}
                      onChange={(e) => setLeadKeyword(e.target.value)}
                      placeholder={cur.searchKeywordPlaceholder}
                      className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{cur.platformLabel}</label>
                    <select
                      value={leadPlatform}
                      onChange={(e) => setLeadPlatform(e.target.value)}
                      className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    >
                      <option value="YouTube">YouTube</option>
                      <option value="Twitter/X">Twitter/X</option>
                      <option value="Instagram">Instagram</option>
                    </select>
                  </div>
                </div>
                <button
                  onClick={handleSearchLeads}
                  disabled={isSearchingLeads || !leadKeyword.trim()}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-xl text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mb-6"
                >
                  {isSearchingLeads ? (
                    <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> {cur.searchingLeads}</>
                  ) : (
                    <><Users className="w-4 h-4" /> {cur.searchLeadsBtn}</>
                  )}
                </button>

                {leadResults.length > 0 && (
                  <div className="mt-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-100 dark:border-slate-700 overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-100 dark:bg-slate-800">
                        <tr>
                          <th className="px-4 py-3 rounded-tl-lg">{cur.leadName}</th>
                          <th className="px-4 py-3">{cur.leadPlatform}</th>
                          <th className="px-4 py-3">{cur.leadNiche}</th>
                          <th className="px-4 py-3">{cur.leadEmail}</th>
                          <th className="px-4 py-3 rounded-tr-lg">{cur.action}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {leadResults.map((lead, idx) => (
                          <tr key={idx} className="border-b border-slate-200 dark:border-slate-700 last:border-0">
                            <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">{lead.name} <span className="text-xs text-slate-500">({lead.followers})</span></td>
                            <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{lead.platform}</td>
                            <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{lead.niche}</td>
                            <td className="px-4 py-3 text-blue-600 dark:text-blue-400">{lead.email}</td>
                            <td className="px-4 py-3">
                              <button className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-3 py-1.5 rounded-lg font-medium hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors">
                                {cur.sendEmailBtn}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>

            {/* AI Super Agent Orchestrator Panel */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col md:col-span-2">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{cur.aiSuperAgent}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{cur.superAgentSub}</p>
                  </div>
                </div>
                <button 
                  onClick={handleOrchestrate}
                  disabled={isOrchestrating || !orchestrationTask.trim()}
                  className="px-6 py-2 bg-amber-600 text-white rounded-lg text-sm font-medium hover:bg-amber-700 transition-colors disabled:opacity-70 flex items-center gap-2"
                >
                  {isOrchestrating ? (
                    <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> {cur.orchestrating}</>
                  ) : (
                    <><Sparkles className="w-4 h-4" /> {cur.orchestrateBtn}</>
                  )}
                </button>
              </div>
              
              <div className="p-6 space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.taskDescription}</label>
                  <textarea 
                    value={orchestrationTask}
                    onChange={e => setOrchestrationTask(e.target.value)}
                    placeholder={cur.taskPlaceholder}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all min-h-[100px] resize-none"
                  />
                </div>

                {orchestrationResult && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                      <Terminal className="w-4 h-4 text-amber-600" /> {cur.orchestrationResult}
                    </div>
                    <div className="p-6 bg-slate-900 rounded-2xl border border-slate-800 font-mono text-sm overflow-hidden">
                      <div className="flex items-center gap-2 text-amber-400 mb-4 pb-2 border-b border-slate-800">
                        <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                        Orchestration Successful
                      </div>
                      <pre className="text-xs text-slate-300 overflow-x-auto">
                        {JSON.stringify(orchestrationResult, null, 2)}
                      </pre>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
            
            {/* AI Copywriter Panel */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col md:col-span-2">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{cur.aiCopywriter}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{cur.copywriterSub}</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6 grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.productNameLabel}</label>
                    <input 
                      type="text" 
                      value={productName}
                      onChange={e => setProductName(e.target.value)}
                      placeholder={cur.productNamePlaceholder}
                      className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.productFeaturesLabel}</label>
                    <textarea 
                      value={productFeatures}
                      onChange={e => setProductFeatures(e.target.value)}
                      placeholder={cur.productFeaturesPlaceholder}
                      rows={4}
                      className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                    />
                  </div>
                  <button 
                    onClick={handleGenerateCopy}
                    disabled={isGeneratingCopy || !productName || !productFeatures}
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    {isGeneratingCopy ? (
                      <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> {cur.generating}</>
                    ) : (
                      <><Zap className="w-4 h-4" /> {cur.generateBtn}</>
                    )}
                  </button>
                </div>
                
                <div className="space-y-2 flex flex-col">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.copyResult}</label>
                  <div className="flex-1 p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-300 text-sm whitespace-pre-wrap min-h-[200px] relative group">
                    {generatedCopy ? (
                      <>
                        {generatedCopy}
                        <button 
                          onClick={() => handleCopy(generatedCopy, 'copy')}
                          className="absolute top-4 right-4 p-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:text-blue-600"
                        >
                          {copiedId === 'copy' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </>
                    ) : (
                      <span className="text-slate-400 italic">{cur.copyPlaceholder}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* AI Image Generator Panel */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col md:col-span-2">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 flex items-center justify-center">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{cur.aiImageGen}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{cur.imageGenSub}</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6 grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.productNameLabel}</label>
                    <input 
                      type="text" 
                      value={productName}
                      onChange={e => setProductName(e.target.value)}
                      placeholder="예: 노션 마스터 템플릿"
                      className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.imageStyleLabel}</label>
                    <select 
                      value={imageStyle}
                      onChange={e => setImageStyle(e.target.value)}
                      className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    >
                      <option value="Modern, Minimalist, Tech">Modern & Tech</option>
                      <option value="Vibrant, Energetic, Creative">Vibrant & Creative</option>
                      <option value="Professional, Corporate, Clean">Professional & Clean</option>
                      <option value="Artistic, Abstract, Dreamy">Artistic & Dreamy</option>
                    </select>
                  </div>
                  <button 
                    onClick={handleGenerateImage}
                    disabled={isGeneratingImage || !productName}
                    className="w-full py-3 bg-pink-600 text-white rounded-lg font-semibold hover:bg-pink-700 transition-colors disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {isGeneratingImage ? (
                      <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> {cur.generating}</>
                    ) : (
                      <><Zap className="w-4 h-4" /> {cur.generateImageBtn}</>
                    )}
                  </button>
                </div>
                
                <div className="space-y-2 flex flex-col">
                  <label className="text-sm font-medium text-slate-700">{cur.imageResult}</label>
                  <div className="flex-1 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-center overflow-hidden min-h-[300px] relative group">
                    {generatedImage ? (
                      <>
                        <img src={generatedImage} alt="Generated Promo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                          <a 
                            href={generatedImage} 
                            download={`promo-${productName.replace(/\s+/g, '-').toLowerCase()}.png`}
                            className="p-3 bg-white text-slate-900 rounded-full hover:bg-slate-100 transition-colors shadow-lg"
                            title="Download Image"
                          >
                            <Download className="w-5 h-5" />
                          </a>
                          <button 
                            onClick={() => {
                              setNewProduct(prev => ({ ...prev, image: generatedImage }));
                              toast.success(lang === 'ko' ? '신규 상품 이미지로 설정되었습니다' : 'Set as new product image');
                            }}
                            className="p-3 bg-pink-600 text-white rounded-full hover:bg-pink-700 transition-colors shadow-lg"
                            title="Set as New Product Image"
                          >
                            <Sparkles className="w-5 h-5" />
                          </button>
                        </div>
                      </>
                    ) : (
                      <span className="text-slate-400 italic">{cur.imagePlaceholder}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* AI Chatbot Panel */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col md:col-span-2">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{cur.aiChatbot}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{cur.chatbotSub}</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden flex flex-col h-[400px]">
                  <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 flex items-center justify-between">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{cur.chatTest}</span>
                    <button 
                      onClick={() => setChatMessages([])}
                      className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      Reset
                    </button>
                  </div>
                  
                  <div className="flex-1 p-4 overflow-y-auto space-y-4">
                    <div className="flex justify-start">
                      <div className="max-w-[80%] p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm">
                        {cur.chatStart}
                      </div>
                    </div>
                    {chatMessages.map((msg, i) => (
                      <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                          msg.role === 'user' 
                            ? 'bg-blue-600 text-white' 
                            : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                        }`}>
                          {msg.text}
                        </div>
                      </div>
                    ))}
                    {isTyping && (
                      <div className="flex justify-start">
                        <div className="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex gap-1">
                          <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                          <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                          <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-4 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex gap-2">
                    <input 
                      type="text" 
                      value={userMessage}
                      onChange={e => setUserMessage(e.target.value)}
                      onKeyPress={e => e.key === 'Enter' && handleSendMessage()}
                      placeholder={cur.chatPlaceholder}
                      className="flex-1 px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
                    />
                    <button 
                      onClick={handleSendMessage}
                      disabled={isTyping || !userMessage.trim()}
                      className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Sales Analysis Panel */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col md:col-span-2">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{cur.aiSalesAnalysis}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{cur.salesAnalysisSub}</p>
                  </div>
                </div>
                <button 
                  onClick={handleAnalyzeSales}
                  disabled={isAnalyzingSales}
                  className="px-4 py-2 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-colors disabled:opacity-70 flex items-center gap-2 text-sm"
                >
                  {isAnalyzingSales ? (
                    <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> {cur.generating}</>
                  ) : (
                    <><Activity className="w-4 h-4" /> {cur.analyzeSalesBtn}</>
                  )}
                </button>
              </div>
              
              <div className="p-6 space-y-8">
                {/* Sales Chart */}
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4" /> {cur.salesTrend}
                  </h3>
                  <div className="h-[300px] w-full bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-100 dark:border-slate-800">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={mockSalesData}>
                        <defs>
                          <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? "#334155" : "#e2e8f0"} />
                        <XAxis dataKey="date" stroke={darkMode ? "#94a3b8" : "#64748b"} fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke={darkMode ? "#94a3b8" : "#64748b"} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: darkMode ? '#1e293b' : '#fff', borderRadius: '12px', border: darkMode ? '1px solid #334155' : '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Area type="monotone" dataKey="sales" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* AI Insights Grid */}
                {salesAnalysis && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid md:grid-cols-3 gap-6"
                  >
                    <div className="p-5 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                      <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">{cur.revenuePrediction}</p>
                      <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{salesAnalysis.prediction}</p>
                    </div>
                    <div className="p-5 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                      <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">{cur.topProduct}</p>
                      <p className="text-2xl font-black text-slate-900 dark:text-white">{salesAnalysis.topProduct}</p>
                    </div>
                    <div className="p-5 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                      <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">{cur.growthRate}</p>
                      <p className="text-2xl font-black text-blue-600 dark:text-blue-400">{salesAnalysis.growthRate}</p>
                    </div>
                    
                    <div className="md:col-span-2 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-900/30">
                      <h4 className="text-sm font-bold text-blue-900 dark:text-blue-300 mb-3 flex items-center gap-2">
                        <Bot className="w-4 h-4" /> {cur.salesInsights}
                      </h4>
                      <ul className="space-y-2">
                        {salesAnalysis.insights.map((insight: string, i: number) => (
                          <li key={i} className="text-sm text-blue-800 dark:text-blue-400 flex items-start gap-2">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 dark:bg-blue-600 flex-shrink-0" />
                            {insight}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-6 bg-amber-50 dark:bg-amber-900/20 rounded-2xl border border-amber-100 dark:border-amber-900/30">
                      <h4 className="text-sm font-bold text-amber-900 dark:text-amber-300 mb-3 flex items-center gap-2">
                        <Zap className="w-4 h-4" /> {cur.recommendation}
                      </h4>
                      <p className="text-sm text-amber-800 dark:text-amber-400 italic leading-relaxed">
                        "{salesAnalysis.recommendation}"
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* AI Global Expansion Panel */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col md:col-span-2">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 flex items-center justify-center">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{cur.globalExpansion}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{cur.globalSub}</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                        <Languages className="w-4 h-4" /> {cur.targetLangLabel}
                      </label>
                      <select 
                        value={targetLang}
                        onChange={e => setTargetLang(e.target.value)}
                        className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                      >
                        <option value="English">{cur.langEnglish}</option>
                        <option value="Japanese">{cur.langJapanese}</option>
                        <option value="Chinese">{cur.langChinese}</option>
                        <option value="Spanish">{cur.langSpanish}</option>
                        <option value="French">{cur.langFrench}</option>
                      </select>
                    </div>
                    <button 
                      onClick={handleGlobalExpansion}
                      disabled={isTranslating}
                      className="w-full py-3 bg-orange-600 text-white rounded-lg font-bold hover:bg-orange-700 transition-colors disabled:opacity-70 flex items-center justify-center gap-2"
                    >
                      {isTranslating ? (
                        <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> {cur.translating}</>
                      ) : (
                        <><Zap className="w-4 h-4" /> {cur.translateBtn}</>
                      )}
                    </button>
                    {translationSuccess && (
                      <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 rounded-lg border border-emerald-100 dark:border-emerald-900/30 text-sm flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" /> {cur.translationSuccessMsg}
                      </div>
                    )}
                  </div>

                  <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-orange-500" /> {cur.strategyInsights}
                    </h4>
                    {globalStrategy ? (
                      <div className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                        {globalStrategy}
                      </div>
                    ) : (
                      <div className="h-32 flex flex-col items-center justify-center text-slate-400 text-sm italic">
                        <Globe className="w-8 h-8 mb-2 opacity-20" />
                        {cur.globalStrategyPlaceholder}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* AI Community Management Panel */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col md:col-span-2">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{cur.aiCommunity}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{cur.communitySub}</p>
                  </div>
                </div>
                <button 
                  onClick={handleModerateCommunity}
                  disabled={isModerating}
                  className="px-4 py-2 bg-pink-600 text-white rounded-lg font-semibold hover:bg-pink-700 transition-colors disabled:opacity-70 flex items-center gap-2 text-sm"
                >
                  {isModerating ? (
                    <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> {cur.generating}</>
                  ) : (
                    <><Shield className="w-4 h-4" /> {cur.moderateBtn}</>
                  )}
                </button>
              </div>
              
              <div className="p-6 space-y-6">
                <div className="grid gap-6">
                  {communityPosts.map((post) => {
                    const moderation = moderationResults.find(m => m.postId === post.id);
                    return (
                      <div key={post.id} className="p-5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex flex-col md:flex-row gap-6">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-bold text-slate-900 dark:text-white">{post.author}</span>
                            <span className="text-xs text-slate-400 dark:text-slate-500">{post.date}</span>
                          </div>
                          <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed mb-4">{post.content}</p>
                          
                          {moderation && (
                            <motion.div 
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm rounded-xl"
                            >
                              <p className="text-xs font-bold text-blue-500 dark:text-blue-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                                <Bot className="w-3 h-3" /> {cur.aiResponse}
                              </p>
                              <p className="text-sm text-slate-600 dark:text-slate-400 italic">"{moderation.response}"</p>
                            </motion.div>
                          )}
                        </div>

                        {moderation && (
                          <div className="md:w-48 flex flex-col gap-3">
                            <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center text-center">
                              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase mb-1">{cur.sentiment}</p>
                              <div className={`flex items-center gap-1 text-xs font-bold ${
                                moderation.sentiment === 'Positive' ? 'text-emerald-600 dark:text-emerald-400' : 
                                moderation.sentiment === 'Negative' ? 'text-rose-600 dark:text-rose-400' : 'text-slate-600 dark:text-slate-400'
                              }`}>
                                {moderation.sentiment === 'Positive' ? <><ThumbsUp className="w-3 h-3" /> {cur.sentimentPositive}</> : 
                                 moderation.sentiment === 'Negative' ? <><AlertCircle className="w-3 h-3" /> {cur.sentimentNegative}</> : 
                                 cur.sentimentNeutral}
                              </div>
                            </div>
                            <div className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center ${
                              moderation.action === 'Delete' ? 'bg-rose-50 dark:bg-rose-900/20 border-rose-100 dark:border-rose-900/30 text-rose-600 dark:text-rose-400' :
                              moderation.action === 'Flag' ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-100 dark:border-amber-900/30 text-amber-600 dark:text-amber-400' :
                              'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-100 dark:border-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                            }`}>
                              <p className="text-[10px] font-bold opacity-50 uppercase mb-1">{cur.action}</p>
                              <div className="flex items-center gap-1 text-xs font-bold">
                                {moderation.action === 'Delete' ? <><Trash2 className="w-3 h-3" /> {cur.actionDelete}</> : 
                                 moderation.action === 'Flag' ? <><AlertCircle className="w-3 h-3" /> {cur.actionFlag}</> : 
                                 <><CheckCircle2 className="w-3 h-3" /> {cur.actionApprove}</>}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* AI Tax & Settlement Panel */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col md:col-span-2">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                    <Receipt className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{cur.aiTax}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{cur.taxSub}</p>
                  </div>
                </div>
                <button 
                  onClick={handleAnalyzeTax}
                  disabled={isAnalyzingTax}
                  className="px-4 py-2 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700 transition-colors disabled:opacity-70 flex items-center gap-2 text-sm"
                >
                  {isAnalyzingTax ? (
                    <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> {cur.generating}</>
                  ) : (
                    <><Calculator className="w-4 h-4" /> {cur.analyzeTaxBtn}</>
                  )}
                </button>
              </div>
              
              <div className="p-6 space-y-8">
                {taxAnalysis ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                  >
                    <div className="grid md:grid-cols-4 gap-4">
                      <div className="p-5 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                        <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">{cur.totalRevenue}</p>
                        <p className="text-xl font-black text-slate-900 dark:text-white">{taxAnalysis.totalRevenue}</p>
                      </div>
                      <div className="p-5 bg-rose-50 dark:bg-rose-900/20 rounded-2xl border border-rose-100 dark:border-rose-900/30">
                        <p className="text-[10px] font-bold text-rose-500 dark:text-rose-400 uppercase tracking-wider mb-1">{cur.estimatedTax}</p>
                        <p className="text-xl font-black text-rose-600 dark:text-rose-400">-{taxAnalysis.estimatedTax}</p>
                      </div>
                      <div className="p-5 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                        <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">{cur.platformFees}</p>
                        <p className="text-xl font-black text-slate-900 dark:text-white">-{taxAnalysis.platformFees}</p>
                      </div>
                      <div className="p-5 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl border border-emerald-100 dark:border-emerald-900/30">
                        <p className="text-[10px] font-bold text-emerald-500 dark:text-emerald-400 uppercase tracking-wider mb-1">{cur.netSettlement}</p>
                        <p className="text-xl font-black text-emerald-600 dark:text-emerald-400">{taxAnalysis.netSettlement}</p>
                      </div>
                    </div>

                    <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-900/30">
                      <h4 className="text-sm font-bold text-blue-900 dark:text-blue-300 mb-4 flex items-center gap-2">
                        <Bot className="w-4 h-4" /> {cur.taxInsights}
                      </h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        {taxAnalysis.taxInsights.map((insight: string, i: number) => (
                          <div key={i} className="flex items-start gap-3 p-3 bg-white/50 dark:bg-slate-800/50 rounded-xl border border-blue-200/50 dark:border-blue-900/50">
                            <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">
                              {i + 1}
                            </div>
                            <p className="text-sm text-blue-800 dark:text-blue-400 leading-relaxed">{insight}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <div className="h-48 flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 text-sm italic">
                    <Wallet className="w-12 h-12 mb-3 opacity-20" />
                    {cur.taxAnalysisPlaceholder}
                  </div>
                )}
              </div>
            </div>

            {/* AI Marketing Campaign Panel */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col md:col-span-2">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <Megaphone className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{cur.aiMarketing}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{cur.marketingSub}</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6 space-y-6">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.productNameLabel}</label>
                    <input 
                      type="text" 
                      value={campaignProductName}
                      onChange={e => setCampaignProductName(e.target.value)}
                      placeholder={cur.productNamePlaceholder}
                      className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.targetAudienceLabel}</label>
                    <input 
                      type="text" 
                      value={campaignTargetAudience}
                      onChange={e => setCampaignTargetAudience(e.target.value)}
                      placeholder={cur.targetAudiencePlaceholder}
                      className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.campaignGoalLabel}</label>
                    <select 
                      value={campaignGoal}
                      onChange={e => setCampaignGoal(e.target.value)}
                      className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    >
                      <option value="Sales Growth">{cur.goalSales}</option>
                      <option value="Brand Awareness">{cur.goalAwareness}</option>
                      <option value="Product Launch">{cur.goalLaunch}</option>
                      <option value="Customer Retention">{cur.goalRetention}</option>
                    </select>
                  </div>
                </div>

                <button 
                  onClick={handleGenerateCampaign}
                  disabled={isGeneratingCampaign || !campaignProductName}
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  {isGeneratingCampaign ? (
                    <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> {cur.generating}</>
                  ) : (
                    <><Sparkles className="w-4 h-4" /> {cur.generateCampaignBtn}</>
                  )}
                </button>

                {campaignResult && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8 mt-8"
                  >
                    <div className="p-6 bg-blue-900 dark:bg-black text-white rounded-2xl shadow-lg relative overflow-hidden border border-blue-800 dark:border-slate-800">
                      <div className="absolute top-0 right-0 p-8 opacity-10">
                        <Megaphone className="w-32 h-32 rotate-12" />
                      </div>
                      <p className="text-xs font-bold text-blue-300 dark:text-blue-400 uppercase tracking-widest mb-1">{cur.campaignNameLabel}</p>
                      <h3 className="text-3xl font-black mb-4">{campaignResult.campaignName}</h3>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                          <Target className="w-4 h-4 text-blue-600" /> {cur.executionPlan}
                        </h4>
                        <div className="space-y-3">
                          {campaignResult.executionPlan.map((step: string, i: number) => (
                            <div key={i} className="flex items-start gap-3 p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl">
                              <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 text-xs font-bold">
                                {i + 1}
                              </div>
                              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{step}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                          <Globe className="w-4 h-4 text-blue-600" /> {cur.socialMediaIdeas}
                        </h4>
                        <div className="space-y-3">
                          {campaignResult.socialMediaPosts.map((post: any, i: number) => (
                            <div key={i} className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                              <p className="text-[10px] font-bold text-blue-500 dark:text-blue-400 uppercase tracking-wider mb-1">{post.platform}</p>
                              <p className="text-sm text-slate-600 dark:text-slate-400 italic leading-relaxed">"{post.content}"</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                      <div className="p-6 bg-slate-900 dark:bg-black text-white rounded-2xl border border-slate-800 dark:border-slate-900 relative group">
                        <h4 className="text-sm font-bold text-slate-400 mb-4 flex items-center gap-2">
                          <Mail className="w-4 h-4" /> {cur.emailMarketing}
                        </h4>
                        <div className="space-y-3">
                          <div className="p-3 bg-slate-800 dark:bg-slate-900 rounded-lg border border-slate-700 dark:border-slate-800">
                            <p className="text-xs text-slate-500 mb-1">{cur.subjectLabel}:</p>
                            <p className="text-sm font-bold">{campaignResult.emailCampaign.subject}</p>
                          </div>
                          <div className="p-4 bg-slate-800 dark:bg-slate-900 rounded-lg border border-slate-700 dark:border-slate-800">
                            <p className="text-xs text-slate-500 mb-1">{cur.bodyLabel}:</p>
                            <p className="text-sm text-slate-300 dark:text-slate-400 whitespace-pre-wrap leading-relaxed">
                              {campaignResult.emailCampaign.body}
                            </p>
                          </div>
                        </div>
                        <button 
                          onClick={() => handleCopy(`${campaignResult.emailCampaign.subject}\n\n${campaignResult.emailCampaign.body}`, 'campaign')}
                          className="absolute top-4 right-4 p-2 bg-slate-800 dark:bg-slate-900 border border-slate-700 dark:border-slate-800 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:text-blue-400"
                        >
                          {copiedId === 'campaign' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* AI Personal Branding Panel */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col md:col-span-2 transition-colors">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                    <UserCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{cur.aiBranding}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{cur.brandingSub}</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6 space-y-6">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.creatorNameLabel}</label>
                    <input 
                      type="text" 
                      value={creatorName}
                      onChange={e => setCreatorName(e.target.value)}
                      placeholder={cur.creatorNamePlaceholder}
                      className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-rose-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.nicheLabel}</label>
                    <input 
                      type="text" 
                      value={creatorNiche}
                      onChange={e => setCreatorNiche(e.target.value)}
                      placeholder={cur.nichePlaceholder}
                      className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-rose-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.valuesLabel}</label>
                    <input 
                      type="text" 
                      value={creatorValues}
                      onChange={e => setCreatorValues(e.target.value)}
                      placeholder={cur.valuesPlaceholder}
                      className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-rose-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <button 
                  onClick={handleGenerateBranding}
                  disabled={isGeneratingBranding || !creatorName}
                  className="w-full py-3 bg-rose-600 text-white rounded-lg font-bold hover:bg-rose-700 transition-colors disabled:opacity-70 flex items-center justify-center gap-2"
                >
                  {isGeneratingBranding ? (
                    <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> {cur.generating}</>
                  ) : (
                    <><Award className="w-4 h-4" /> {cur.generateBrandingBtn}</>
                  )}
                </button>

                {brandingResult && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8 mt-8"
                  >
                    <div className="p-8 bg-gradient-to-br from-rose-500 to-pink-600 text-white rounded-3xl shadow-xl text-center">
                      <p className="text-xs font-bold text-rose-100 uppercase tracking-widest mb-2">{cur.tagline}</p>
                      <h3 className="text-3xl font-black mb-6 italic">"{brandingResult.tagline}"</h3>
                      <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-sm font-medium backdrop-blur-sm">
                        <Bot className="w-4 h-4" /> {cur.brandVoice}: {brandingResult.brandVoice}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                          <Layout className="w-4 h-4 text-rose-600" /> {cur.contentPillars}
                        </h4>
                        <div className="grid gap-3">
                          {brandingResult.contentPillars.map((pillar: string, i: number) => (
                            <div key={i} className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 flex items-center justify-center flex-shrink-0 text-sm font-bold">
                                {i + 1}
                              </div>
                              <p className="font-bold text-slate-800 dark:text-slate-200">{pillar}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                          <Mail className="w-4 h-4 text-rose-600" /> {cur.bioDraft}
                        </h4>
                        <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 relative group">
                          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
                            {brandingResult.bioDraft}
                          </p>
                          <div className="absolute -top-3 -right-3 w-10 h-10 bg-white dark:bg-slate-700 rounded-full border border-slate-200 dark:border-slate-600 flex items-center justify-center shadow-sm">
                            <Send className="w-4 h-4 text-slate-400" />
                          </div>
                          <button 
                            onClick={() => handleCopy(brandingResult.bioDraft, 'bio')}
                            className="absolute top-4 right-4 p-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:text-rose-600"
                          >
                            {copiedId === 'bio' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-slate-900 text-white rounded-3xl border border-slate-800">
                      <h4 className="text-sm font-bold text-slate-400 mb-6 flex items-center gap-2">
                        <BookOpen className="w-4 h-4" /> {cur.brandingRoadmap}
                      </h4>
                      <div className="space-y-4">
                        {brandingResult.roadmap.map((item: string, i: number) => (
                          <div key={i} className="flex items-start gap-4 group">
                            <div className="flex flex-col items-center">
                              <div className="w-8 h-8 rounded-full bg-rose-600 text-white flex items-center justify-center flex-shrink-0 text-xs font-bold z-10">
                                {i + 1}
                              </div>
                              {i < brandingResult.roadmap.length - 1 && (
                                <div className="w-0.5 h-full bg-slate-800 -mt-1 group-hover:bg-rose-900 transition-colors" />
                              )}
                            </div>
                            <div className="pb-6">
                              <p className="text-sm text-slate-300 leading-relaxed">{item}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* AI Content Calendar Panel */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col md:col-span-2 transition-colors">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{cur.aiCalendar}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{cur.calendarSub}</p>
                  </div>
                </div>
                <button 
                  onClick={handleGenerateCalendar}
                  disabled={isGeneratingCalendar}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-70 flex items-center gap-2 text-sm"
                >
                  {isGeneratingCalendar ? (
                    <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> {cur.generating}</>
                  ) : (
                    <><Sparkles className="w-4 h-4" /> {cur.generateCalendarBtn}</>
                  )}
                </button>
              </div>
              
              <div className="p-6">
                {isGeneratingCalendar && (
                  <div className="space-y-4">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="h-20 bg-slate-100 dark:bg-slate-800 rounded-xl animate-pulse" />
                    ))}
                  </div>
                )}
                
                {calendarResult && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4"
                  >
                    {calendarResult.map((item: any, i: number) => (
                      <div key={i} className="p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl hover:shadow-md transition-all group">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest">Day {item.day}</span>
                          <span className="text-[10px] px-1.5 py-0.5 bg-white dark:bg-slate-700 rounded border border-slate-200 dark:border-slate-600 text-slate-500">{item.platform}</span>
                        </div>
                        <p className="text-xs font-bold text-slate-900 dark:text-white mb-1 line-clamp-1">{item.topic}</p>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed mb-3 italic">"{item.content}"</p>
                        <div className="flex flex-wrap gap-1">
                          {item.hashtags.map((h: string, j: number) => (
                            <span key={j} className="text-[9px] text-blue-500">#{h}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </div>
            </div>

            {/* AI Review Analysis Panel */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col md:col-span-2 transition-colors">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{cur.aiReviewAnalysis}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{cur.reviewAnalysisSub}</p>
                  </div>
                </div>
                <button 
                  onClick={handleAnalyzeReviews}
                  disabled={isAnalyzingReviews}
                  className="px-4 py-2 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700 transition-colors disabled:opacity-70 flex items-center gap-2 text-sm"
                >
                  {isAnalyzingReviews ? (
                    <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> {cur.generating}</>
                  ) : (
                    <><Zap className="w-4 h-4" /> {cur.analyzeReviewsBtn}</>
                  )}
                </button>
              </div>
              
              <div className="p-6">
                {isAnalyzingReviews && (
                  <div className="space-y-6">
                    {[1, 2].map(i => (
                      <div key={i} className="h-32 bg-slate-100 dark:bg-slate-800 rounded-xl animate-pulse" />
                    ))}
                  </div>
                )}
                
                {reviewAnalysisResults.length > 0 && (
                  <div className="space-y-6">
                    <div className="grid md:grid-cols-3 gap-4">
                      {reviewAnalysisResults.map((analysis: any, i: number) => (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          key={i} 
                          className="p-5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold text-slate-400">Review #{i+1}</span>
                            <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter ${
                              analysis.sentiment === 'Positive' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                              analysis.sentiment === 'Negative' ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400' :
                              'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400'
                            }`}>
                              {analysis.sentiment === 'Positive' ? cur.sentimentPositive : 
                               analysis.sentiment === 'Negative' ? cur.sentimentNegative : cur.sentimentNeutral}
                            </span>
                          </div>
                          <p className="text-sm text-slate-700 dark:text-slate-300 mb-4 italic leading-relaxed">"{analysis.review}"</p>
                          <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800">
                            <p className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-1">{cur.suggestedResponse}</p>
                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{analysis.suggestedResponse}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Database & API Settings Panel */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col md:col-span-2 transition-colors">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <Database className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{cur.dbSettings}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{cur.dbSub}</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6 bg-white dark:bg-slate-900">
                <form onSubmit={handleSaveConfig} className="space-y-6 max-w-3xl">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.supabaseUrlLabel}</label>
                      <input 
                        type="text" 
                        value={config.supabaseUrl}
                        onChange={e => setConfig({...config, supabaseUrl: e.target.value})}
                        placeholder="https://xxxx.supabase.co"
                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.supabaseKeyLabel}</label>
                      <input 
                        type="password" 
                        value={config.supabaseKey}
                        onChange={e => setConfig({...config, supabaseKey: e.target.value})}
                        placeholder="eyJh..."
                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      />
                      <p className="text-xs text-slate-500 dark:text-slate-400">Required for backend operations. Do not use anon key.</p>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.anthropicKeyLabel}</label>
                      <input 
                        type="password" 
                        value={config.anthropicKey}
                        onChange={e => setConfig({...config, anthropicKey: e.target.value})}
                        placeholder="sk-ant-..."
                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.portoneIdLabel}</label>
                      <input 
                        type="text" 
                        value={config.portoneId}
                        onChange={e => setConfig({...config, portoneId: e.target.value})}
                        placeholder="store-..."
                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.paypalClientIdLabel}</label>
                      <input 
                        type="text" 
                        value={config.paypalClientId}
                        onChange={e => setConfig({...config, paypalClientId: e.target.value})}
                        placeholder="Aa..."
                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.paypalClientSecretLabel}</label>
                      <input 
                        type="password" 
                        value={config.paypalClientSecret}
                        onChange={e => setConfig({...config, paypalClientSecret: e.target.value})}
                        placeholder="E..."
                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.googleMapsApiKeyLabel}</label>
                      <input 
                        type="password" 
                        value={import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''}
                        readOnly
                        className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 rounded-lg outline-none cursor-not-allowed"
                      />
                      <p className="text-[10px] text-slate-400">
                        .env 파일에서 VITE_GOOGLE_MAPS_API_KEY를 설정하세요.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.paypalApiUrlLabel}</label>
                      <select 
                        value={config.paypalApiUrl}
                        onChange={e => setConfig({...config, paypalApiUrl: e.target.value})}
                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      >
                        <option value="https://api-m.sandbox.paypal.com">{cur.paypalSandbox}</option>
                        <option value="https://api-m.paypal.com">{cur.paypalLive}</option>
                      </select>
                      <p className="text-[10px] text-amber-600 dark:text-amber-400 font-medium italic">
                        {cur.paypalEnvWarning}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.stripePublishableKeyLabel}</label>
                      <input 
                        type="text" 
                        value={config.stripePublishableKey}
                        onChange={e => setConfig({...config, stripePublishableKey: e.target.value})}
                        placeholder="pk_test_..."
                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.stripeSecretKeyLabel}</label>
                      <input 
                        type="password" 
                        value={config.stripeSecretKey}
                        onChange={e => setConfig({...config, stripeSecretKey: e.target.value})}
                        placeholder="sk_test_..."
                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{cur.cryptoWalletAddressLabel}</label>
                      <input 
                        type="text" 
                        value={config.cryptoWalletAddress}
                        onChange={e => setConfig({...config, cryptoWalletAddress: e.target.value})}
                        placeholder="0x..."
                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <button 
                      type="submit"
                      disabled={isSavingConfig}
                      className="btn-primary px-6 py-2.5 flex items-center gap-2"
                    >
                      {isSavingConfig ? (
                        <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> {cur.saving}</>
                      ) : (
                        <><Save className="w-4 h-4" /> {cur.saveConfig}</>
                      )}
                    </button>
                    
                    <button 
                      type="button"
                      onClick={handleTestPayPal}
                      disabled={isTestingPayPal}
                      className="px-6 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-all flex items-center gap-2 disabled:opacity-50"
                    >
                      {isTestingPayPal ? (
                        <><div className="w-4 h-4 border-2 border-slate-400 border-t-slate-600 rounded-full animate-spin" /> {cur.testing}</>
                      ) : (
                        <><Activity className="w-4 h-4" /> {cur.testPayPal}</>
                      )}
                    </button>

                    <button 
                      type="button"
                      onClick={handleTestStripe}
                      disabled={isTestingStripe}
                      className="px-6 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-all flex items-center gap-2 disabled:opacity-50"
                    >
                      {isTestingStripe ? (
                        <><div className="w-4 h-4 border-2 border-slate-400 border-t-slate-600 rounded-full animate-spin" /> {cur.testing}</>
                      ) : (
                        <><Activity className="w-4 h-4" /> {cur.testStripe}</>
                      )}
                    </button>

                    {configSaved && (
                      <span className="text-emerald-600 dark:text-emerald-400 text-sm font-medium flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> {cur.saved}
                      </span>
                    )}
                  </div>
                </form>
              </div>
            </div>

            {/* Google Maps API Guide Panel */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col md:col-span-2">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{cur.googleMapsGuideTitle}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{cur.googleMapsGuideSub}</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6 bg-white dark:bg-slate-900">
                <div className="max-w-3xl space-y-6">
                  <ol className="list-decimal list-inside space-y-4 text-slate-700 dark:text-slate-300">
                    <li>
                      <span className="font-medium">{cur.googleMapsStep1}</span>
                      <a href="https://console.cloud.google.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline ml-2 inline-flex items-center gap-1">
                        Google Cloud Console <ExternalLink className="w-3 h-3" />
                      </a>
                    </li>
                    <li><span className="font-medium">{cur.googleMapsStep2}</span></li>
                    <li><span className="font-medium">{cur.googleMapsStep3}</span></li>
                    <li>
                      <span className="font-medium">{cur.googleMapsStep4}</span>
                      <div className="mt-2 relative">
                        <pre className="bg-slate-950 text-slate-300 p-4 rounded-lg text-sm overflow-x-auto border border-slate-800">
                          <code>VITE_GOOGLE_MAPS_API_KEY=AIzaSyYourApiKeyHere...</code>
                        </pre>
                        <button 
                          onClick={() => {
                            navigator.clipboard.writeText('VITE_GOOGLE_MAPS_API_KEY=');
                            toast.success('복사되었습니다.');
                          }}
                          className="absolute top-3 right-3 p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-400 rounded-md transition-colors"
                          title="Copy"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                    </li>
                    <li><span className="font-medium">{cur.googleMapsStep5}</span></li>
                  </ol>
                  
                  <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/30 rounded-xl flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-500 shrink-0 mt-0.5" />
                    <div className="text-sm text-amber-800 dark:text-amber-400">
                      <p className="font-bold mb-1">보안 주의사항</p>
                      <p>API 키가 유출되지 않도록 주의하세요. Google Cloud Console에서 API 키의 <strong>애플리케이션 제한사항</strong>을 설정하여 특정 도메인(웹사이트 URL)에서만 작동하도록 제한하는 것을 권장합니다.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 dark:bg-black text-slate-400 py-12 border-t border-slate-800 dark:border-slate-900 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
            <div className="flex items-center gap-2 text-white">
              <Logo className="w-6 h-6" />
              <span className="font-bold tracking-tight">Hubr</span>
            </div>
            <div className="flex gap-4 text-sm">
              <a href="#" className="hover:text-white transition-colors">{cur.terms}</a>
              <a href="#" className="hover:text-white transition-colors">{cur.privacy}</a>
              <a href="#" className="hover:text-white transition-colors">{cur.refund}</a>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4 text-xs text-slate-500 dark:text-slate-600">
            <div>
              <p>{cur.businessName}: {cur.businessNameVal} | {cur.representative}: {cur.representativeVal}</p>
              <p>{cur.bizRegNo}: 745-05-00127</p>
              <p>{cur.address}: {cur.addressVal}</p>
            </div>
            <div className="md:text-right">
              <p>{cur.customerCenter}: {cur.customerCenterVal}</p>
              <p>{cur.email}: {cur.emailVal}</p>
              <p className="mt-2">{cur.copyrightVal} {cur.copyright}</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Chatbot Widget */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
        {isChatOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="w-[350px] h-[500px] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col"
          >
            <div className="p-4 bg-blue-600 dark:bg-blue-700 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <span className="font-bold">Hubr Support</span>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="p-1 hover:bg-white/10 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50 dark:bg-slate-950">
              <div className="flex justify-start">
                <div className="max-w-[85%] p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm text-slate-700 dark:text-slate-300 text-sm">
                  {cur.chatStart}
                </div>
              </div>
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 dark:bg-blue-500 text-white' 
                      : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex gap-1">
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>
            
            <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex gap-2">
              <input 
                type="text" 
                value={userMessage}
                onChange={e => setUserMessage(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && handleSendMessage()}
                placeholder={cur.chatPlaceholder}
                className="flex-1 px-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm text-slate-900 dark:text-white"
              />
              <button 
                onClick={handleSendMessage}
                disabled={isTyping || !userMessage.trim()}
                className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
        
        <button 
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="w-14 h-14 rounded-full bg-blue-600 text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
        >
          {isChatOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        </button>

        <button 
          onClick={() => setIsVoiceAssistantOpen(!isVoiceAssistantOpen)}
          className="w-14 h-14 rounded-full bg-pink-600 text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
        >
          {isVoiceAssistantOpen ? <X className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
        </button>
      </div>

      <VoiceAssistant 
        isOpen={isVoiceAssistantOpen} 
        onClose={() => setIsVoiceAssistantOpen(false)} 
        lang={lang} 
      />

      {/* Setup Wizard Modal */}
      {showSetupWizard && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-white dark:bg-slate-900 rounded-[32px] shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-md overflow-hidden"
          >
            <div className="p-8 text-center">
              <div className="w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto mb-6">
                <AlertTriangle className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">{cur.setupWizardTitle}</h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-8 leading-relaxed">
                {cur.setupWizardSub}
              </p>
              
              <div className="space-y-3 mb-8">
                {missingKeys.map((key, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-left">
                    <div className="w-2 h-2 rounded-full bg-rose-500" />
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{key}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => {
                    setShowSetupWizard(false);
                    setView('admin');
                  }}
                  className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black hover:scale-[1.02] transition-transform active:scale-95"
                >
                  설정하러 가기
                </button>
                <button 
                  onClick={() => setShowSetupWizard(false)}
                  className="w-full py-4 text-slate-500 dark:text-slate-400 font-bold text-sm hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
                >
                  나중에 하기
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
