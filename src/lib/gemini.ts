import { GoogleGenAI } from "@google/genai";

export const generateProductCopy = async (productName: string, productFeatures: string, lang: 'ko' | 'en') => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const systemInstruction = lang === 'ko' 
    ? "당신은 세계 최고의 카피라이터입니다. 제품 이름과 특징을 바탕으로 고객의 구매 욕구를 자극하는 매력적인 제품 설명을 작성하세요. 톤앤매너는 전문적이면서도 친근하게 유지하세요."
    : "You are a world-class copywriter. Based on the product name and features, write a compelling product description that stimulates the customer's desire to buy. Keep the tone professional yet friendly.";

  const prompt = lang === 'ko'
    ? `제품명: ${productName}\n주요 특징: ${productFeatures}\n\n위 정보를 바탕으로 매력적인 제품 설명을 작성해줘.`
    : `Product Name: ${productName}\nKey Features: ${productFeatures}\n\nBased on the above information, write a compelling product description.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

export const generatePromoImage = async (productName: string, style: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const prompt = `Create a high-quality promotional social media image for a digital product named "${productName}". Style: ${style}. The image should be vibrant, professional, and suitable for Instagram or LinkedIn. No text in the image, just a symbolic representation of the product.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Gemini Image API Error:", error);
    throw error;
  }
};

export const chatWithAI = async (message: string, history: any[], context: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const systemInstruction = `You are a helpful customer support AI for a digital product store named "Hubr". 
  Context about the store and products: ${context}
  Answer customer inquiries politely and accurately based on the provided context. If you don't know the answer, suggest contacting human support at support@artmall.com.
  Keep answers concise and helpful.`;

  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction,
      },
      history: history,
    });

    const response = await chat.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("Gemini Chat API Error:", error);
    throw error;
  }
};

export const analyzeSalesData = async (salesData: any[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const prompt = `Analyze the following sales data for a digital product store and provide business insights and a revenue prediction for the next month.
  Sales Data: ${JSON.stringify(salesData)}
  
  Return the response in JSON format with the following schema:
  {
    "insights": ["insight 1", "insight 2", ...],
    "topProduct": "Product Name",
    "growthRate": "Percentage",
    "prediction": "Predicted Revenue for Next Month",
    "recommendation": "One key business recommendation"
  }`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Analysis API Error:", error);
    throw error;
  }
};

export const recommendProducts = async (userInterests: string, products: any[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const prompt = `Based on the user's interests: "${userInterests}", recommend the best products from the following list.
  Products: ${JSON.stringify(products)}
  
  Return the response in JSON format as an array of recommended product objects. Each object should include a "reason" field explaining why it was recommended.
  Limit to top 3 recommendations.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Gemini Recommendation API Error:", error);
    throw error;
  }
};

export const translateContent = async (text: string, targetLang: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const prompt = `Translate the following text into ${targetLang}. 
  Maintain the professional and persuasive tone suitable for a digital product store.
  Text: "${text}"`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Translation API Error:", error);
    throw error;
  }
};

export const manageCommunity = async (posts: any[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const prompt = `You are an AI Community Manager for a digital product store called Hubr. 
  Review the following community posts/comments and provide:
  1. An automated friendly response for each.
  2. A sentiment analysis (Positive, Neutral, Negative).
  3. A moderation action (Approve, Flag, Delete).
  
  Posts: ${JSON.stringify(posts)}
  
  Return the response in JSON format as an array of objects, each containing "postId", "response", "sentiment", and "action".`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Gemini Community Management API Error:", error);
    throw error;
  }
};

export const analyzeTaxAndSettlement = async (salesData: any[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const prompt = `You are an AI Tax & Financial Advisor for a digital product store called Hubr. 
  Analyze the following sales data and provide:
  1. Total Revenue calculation.
  2. Estimated Tax (VAT/Sales Tax) based on a global average or specific logic.
  3. Net Settlement amount after platform fees (assume 5% fee) and taxes.
  4. 3-4 professional tax saving tips or financial insights for this business.
  
  Sales Data: ${JSON.stringify(salesData)}
  
  Return the response in JSON format with fields: "totalRevenue", "estimatedTax", "platformFees", "netSettlement", and "taxInsights" (array of strings).`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Tax Analysis API Error:", error);
    throw error;
  }
};

export const generateMarketingCampaign = async (productName: string, targetAudience: string, goal: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const prompt = `You are an AI Marketing Strategist for a digital product store called Hubr. 
  Create a comprehensive marketing campaign for the following product:
  Product Name: ${productName}
  Target Audience: ${targetAudience}
  Campaign Goal: ${goal}
  
  Provide:
  1. A catchy campaign name.
  2. A 3-step execution plan (Phase 1: Awareness, Phase 2: Consideration, Phase 3: Conversion).
  3. 3 social media post ideas (Instagram, Twitter/X, LinkedIn).
  4. An email marketing subject line and short body.
  
  Return the response in JSON format with fields: "campaignName", "executionPlan" (array of strings), "socialMediaPosts" (array of objects with "platform" and "content"), "emailCampaign" (object with "subject" and "body").`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Marketing Campaign API Error:", error);
    throw error;
  }
};

export const generateBrandingStrategy = async (creatorName: string, niche: string, values: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const prompt = `You are an AI Personal Branding Expert for a digital product creator. 
  Create a personal branding strategy for:
  Creator Name: ${creatorName}
  Niche/Expertise: ${niche}
  Core Values: ${values}
  
  Provide:
  1. A unique Brand Tagline.
  2. A "Brand Voice" description (e.g., Authoritative, Friendly, Minimalist).
  3. 3 Content Pillars (topics to consistently post about).
  4. A professional Bio draft for social media.
  5. A 30-day "Authority Building" roadmap.
  
  Return the response in JSON format with fields: "tagline", "brandVoice", "contentPillars" (array of strings), "bioDraft", and "roadmap" (array of strings).`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Branding Strategy API Error:", error);
    throw error;
  }
};

export const generateContentCalendar = async (productName: string, niche: string, lang: 'ko' | 'en') => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const prompt = `You are an AI Social Media Manager. Create a 30-day social media content calendar for the following product:
  Product Name: ${productName}
  Niche: ${niche}
  
  For each day, provide:
  1. Day number (1-30)
  2. Content Topic
  3. Suggested Platform (Instagram, Twitter, LinkedIn, etc.)
  4. Short Caption Draft
  
  Return the response in JSON format as an array of objects with fields: "day", "topic", "platform", "caption".
  The response should be in ${lang === 'ko' ? 'Korean' : 'English'}.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Gemini Content Calendar API Error:", error);
    throw error;
  }
};

export const analyzeReviewSentiment = async (reviews: any[], lang: 'ko' | 'en') => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const prompt = `Analyze the sentiment of the following customer reviews for a digital product store.
  Reviews: ${JSON.stringify(reviews)}
  
  For each review, provide:
  1. Sentiment (Positive, Neutral, Negative)
  2. A score from 0 to 100
  3. A suggested AI response to the customer
  4. A key takeaway for the business
  
  Return the response in JSON format as an array of objects with fields: "reviewId", "sentiment", "score", "suggestedResponse", "takeaway".
  The response should be in ${lang === 'ko' ? 'Korean' : 'English'}.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Gemini Sentiment Analysis API Error:", error);
    throw error;
  }
};
