import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import cors from "cors";
import { config } from "dotenv";
import fs from "fs";

// @ts-ignore
import { checkAll } from "./agents/health-check.mjs";
// @ts-ignore
import { runProductAgent, runSupportAgent } from "./agents/pipeline.mjs";

config({ path: ".env.local", override: true });

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Admin API routes
  app.get("/api/admin/health", async (req, res) => {
    try {
      const results = await checkAll();
      res.json({ results });
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  app.post("/api/admin/test-agents", async (req, res) => {
    try {
      const { agent, params } = req.body;
      
      if (agent === 'product') {
        const result = await runProductAgent({ 
          creatorId: params?.creatorId || 'test', 
          title: params?.title || '노션 마스터 템플릿', 
          productType: params?.productType || 'digital_file', 
          priceKrw: params?.priceKrw || 9900, 
          fileInfo: params?.fileInfo || 'notion_link', 
          rawNotes: params?.rawNotes || '40페이지 PDF 포함' 
        });
        return res.json({ success: true, result });
      }
      
      if (agent === 'support') {
        const result = await runSupportAgent({ 
          creatorId: params?.creatorId || 'test', 
          buyerEmail: params?.buyerEmail || 'test@example.com', 
          message: params?.message || '파일 다운로드가 안 됩니다', 
          orderId: params?.orderId || 'test-order' 
        });
        return res.json({ success: true, result });
      }

      // Default test run if no specific agent provided
      const productRes = await runProductAgent({ creatorId: 'test', title: '노션 마스터 템플릿', productType: 'digital_file', priceKrw: 9900, fileInfo: 'notion_link', rawNotes: '40페이지 PDF 포함' }).catch((e: any) => ({ error: e.message }));
      const supportRes = await runSupportAgent({ creatorId: 'test', buyerEmail: 'test@example.com', message: '파일 다운로드가 안 됩니다', orderId: 'test-order' }).catch((e: any) => ({ error: e.message }));
      res.json({ product: productRes, support: supportRes });
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  app.post("/api/admin/agent/orchestrate", async (req, res) => {
    try {
      const { task } = req.body;
      console.log(`Orchestrating task: ${task}`);
      
      // Simple orchestration logic
      let results = [];
      
      if (task.includes('product') || task.includes('상품')) {
        results.push({ agent: 'ProductAgent', status: 'running', message: '상품 정보 생성 중...' });
        const product = await runProductAgent({ creatorId: 'admin', title: 'AI 자동 생성 상품', productType: 'digital_file', priceKrw: 15000, fileInfo: 'auto_generated', rawNotes: 'Orchestrated task' });
        results.push({ agent: 'ProductAgent', status: 'success', data: product });
      }
      
      if (task.includes('health') || task.includes('상태')) {
        results.push({ agent: 'HealthAgent', status: 'running', message: '시스템 점검 중...' });
        const health = await checkAll();
        results.push({ agent: 'HealthAgent', status: 'success', data: health });
      }
      
      res.json({ success: true, results });
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  app.get("/api/admin/config", (req, res) => {
    res.json({
      supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL || "",
      supabaseKey: process.env.SUPABASE_SERVICE_ROLE_KEY ? "********" : "",
      anthropicKey: process.env.ANTHROPIC_API_KEY ? "********" : "",
      portoneId: process.env.NEXT_PUBLIC_PORTONE_STORE_ID || "",
      paypalClientId: process.env.VITE_PAYPAL_CLIENT_ID || "",
      paypalClientSecret: process.env.PAYPAL_CLIENT_SECRET ? "********" : "",
      paypalApiUrl: process.env.PAYPAL_API_URL || "https://api-m.sandbox.paypal.com",
      stripePublishableKey: process.env.VITE_STRIPE_PUBLISHABLE_KEY || "",
      stripeSecretKey: process.env.STRIPE_SECRET_KEY ? "********" : "",
      cryptoWalletAddress: process.env.VITE_CRYPTO_WALLET_ADDRESS || "",
    });
  });

  app.post("/api/admin/config", (req, res) => {
    const { supabaseUrl, supabaseKey, anthropicKey, portoneId, paypalClientId, paypalClientSecret, paypalApiUrl, stripePublishableKey, stripeSecretKey, cryptoWalletAddress } = req.body;
    
    let envContent = "";
    const envPath = path.join(process.cwd(), ".env.local");
    if (fs.existsSync(envPath)) {
      envContent = fs.readFileSync(envPath, "utf-8");
    }

    const updateEnv = (key: string, value: string) => {
      if (!value || value === "********") return; // Skip empty or masked values
      value = value.trim().replace(/^["']|["']$/g, ''); // Strip quotes
      const regex = new RegExp(`^${key}=.*`, "m");
      if (envContent.match(regex)) {
        envContent = envContent.replace(regex, `${key}=${value}`);
      } else {
        envContent += `\n${key}=${value}`;
      }
      process.env[key] = value;
    };

    updateEnv("NEXT_PUBLIC_SUPABASE_URL", supabaseUrl);
    updateEnv("SUPABASE_SERVICE_ROLE_KEY", supabaseKey);
    updateEnv("ANTHROPIC_API_KEY", anthropicKey);
    updateEnv("NEXT_PUBLIC_PORTONE_STORE_ID", portoneId);
    updateEnv("VITE_PAYPAL_CLIENT_ID", paypalClientId);
    updateEnv("PAYPAL_CLIENT_ID", paypalClientId);
    updateEnv("PAYPAL_CLIENT_SECRET", paypalClientSecret);
    updateEnv("PAYPAL_API_URL", paypalApiUrl);
    updateEnv("VITE_STRIPE_PUBLISHABLE_KEY", stripePublishableKey);
    updateEnv("STRIPE_SECRET_KEY", stripeSecretKey);
    updateEnv("VITE_CRYPTO_WALLET_ADDRESS", cryptoWalletAddress);

    // Clean up empty lines
    envContent = envContent.replace(/^\s*[\r\n]/gm, '');

    fs.writeFileSync(envPath, envContent + "\n");
    res.json({ success: true });
  });

  // Webhook for PortOne / PayPal
  app.post("/api/webhook", async (req, res) => {
    const { gateway } = req.query;
    console.log(`Webhook received from ${gateway}`, req.body);
    // In a real app, verify signature and process payment
    res.json({ success: true });
  });

  // PayPal Connection Test
  app.post("/api/admin/paypal/test", async (req, res) => {
    try {
      const token = await getPayPalAccessToken();
      res.json({ success: true, message: "PayPal authentication successful!" });
    } catch (error: any) {
      console.error("PayPal Test Error:", error);
      res.status(401).json({ success: false, error: error.message });
    }
  });

  // Stripe Connection Test
  app.post("/api/admin/stripe/test", async (req, res) => {
    try {
      const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
      if (!stripeSecretKey) throw new Error("Stripe Secret Key is missing.");
      
      // @ts-ignore
      const Stripe = (await import('stripe')).default;
      const stripe = new Stripe(stripeSecretKey);
      await stripe.accounts.retrieve();
      res.json({ success: true, message: "Stripe authentication successful!" });
    } catch (error: any) {
      console.error("Stripe Test Error:", error);
      res.status(401).json({ success: false, error: error.message });
    }
  });

  // Stripe Payment Intent
  app.post("/api/stripe/create-payment-intent", async (req, res) => {
    try {
      const { amount, currency = "usd" } = req.body;
      const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
      if (!stripeSecretKey) throw new Error("Stripe Secret Key is missing.");

      // @ts-ignore
      const Stripe = (await import('stripe')).default;
      const stripe = new Stripe(stripeSecretKey);
      
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(parseFloat(amount) * 100),
        currency: currency.toLowerCase(),
        automatic_payment_methods: { enabled: true },
      });

      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      console.error("Stripe Create Intent Error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Payment verification
  app.post("/api/payment/verify", async (req, res) => {
    const { payment_id, order_id } = req.body;
    console.log(`Verifying payment ${payment_id} for order ${order_id}`);
    // In a real app, verify with PortOne/PayPal API
    res.json({ success: true, amount_krw: 10000, buyer_email: "test@example.com", product_title: "Test Product" });
  });

  // AI Support
  app.post("/api/ai-support", async (req, res) => {
    const { creator_id, buyer_email, message, type, title, price_krw, notes } = req.body;
    console.log(`AI Support requested`, req.body);
    
    if (type === "generate_product") {
      res.json({
        generated: {
          description: "This is a generated product description.",
          recommended_price_krw: price_krw || 10000,
          tags: ["digital", "template"],
        }
      });
    } else {
      res.json({
        reply: "This is an AI generated reply.",
        confidence: 0.9,
        needs_human: false,
      });
    }
  });

  // PayPal API Helpers
  const getPayPalApiUrl = () => process.env.PAYPAL_API_URL || "https://api-m.sandbox.paypal.com";

  const getPayPalAccessToken = async () => {
    const apiUrl = getPayPalApiUrl();
    const clientId = process.env.PAYPAL_CLIENT_ID?.trim();
    const clientSecret = process.env.PAYPAL_CLIENT_SECRET?.trim();

    console.log(`[PayPal] Attempting authentication with API: ${apiUrl}`);
    if (clientId) {
      console.log(`[PayPal] Using Client ID: ${clientId.substring(0, 8)}...${clientId.substring(clientId.length - 4)}`);
    }
    if (clientSecret) {
      console.log(`[PayPal] Using Secret: ...${clientSecret.substring(clientSecret.length - 4)}`);
    }

    if (!clientId || !clientSecret) {
      const missing = !clientId ? "Client ID" : "Client Secret";
      throw new Error(`PayPal ${missing} is missing. Please configure it in the Admin Dashboard.`);
    }

    const auth = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
    const response = await fetch(`${apiUrl}/v1/oauth2/token`, {
      method: "POST",
      body: "grant_type=client_credentials",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Basic ${auth}`,
      },
    });

    const data = await response.json();
    if (!response.ok) {
      console.error(`[PayPal] Auth Failed:`, data);
      throw new Error(`PayPal Auth Error (${response.status}): ${data.error_description || data.error || JSON.stringify(data)}`);
    }
    return data.access_token;
  };

  app.post("/api/paypal/create-order", async (req, res) => {
    try {
      const { amount, currency = "USD" } = req.body;
      const accessToken = await getPayPalAccessToken();
      const response = await fetch(`${getPayPalApiUrl()}/v2/checkout/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          intent: "CAPTURE",
          purchase_units: [
            {
              amount: {
                currency_code: currency,
                value: amount,
              },
            },
          ],
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(`PayPal Create Order Error: ${JSON.stringify(data)}`);
      }
      res.json(data);
    } catch (error: any) {
      console.error("PayPal Create Order Error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/paypal/capture-order", async (req, res) => {
    try {
      const { orderID } = req.body;
      const accessToken = await getPayPalAccessToken();
      const response = await fetch(
        `${getPayPalApiUrl()}/v2/checkout/orders/${orderID}/capture`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(`PayPal Capture Order Error: ${JSON.stringify(data)}`);
      }
      res.json(data);
    } catch (error: any) {
      console.error("PayPal Capture Order Error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
