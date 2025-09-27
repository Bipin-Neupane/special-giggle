import Stripe from 'stripe';
import { loadStripe } from '@stripe/stripe-js';
import * as Paddle from 'paddle-sdk';
import { PayPalScriptProvider } from '@paypal/react-paypal-js';

const stripePublishableKey = process.env.STRIPE_PUBLISHABLE_KEY!;
const stripeSecretKey = process.env.STRIPE_SECRET_KEY!;
const stripeWebhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

const paddleVendorId = process.env.PADDLE_VENDOR_ID!;
const paddleApiKey = process.env.PADDLE_API_KEY!;
const paddleWebhookSecret = process.env.PADDLE_WEBHOOK_SECRET!;

const paypalClientId = process.env.PAYPAL_CLIENT_ID!;

export const paymentProviders = {
  stripe: {
    enabled: process.env.STRIPE_ENABLED === 'true',
    publicKey: stripePublishableKey,
    secretKey: stripeSecretKey,
    webhookSecret: stripeWebhookSecret,
  },
  paddle: {
    enabled: process.env.PADDLE_ENABLED === 'true',
    vendorId: paddleVendorId,
    apiKey: paddleApiKey,
    webhookSecret: paddleWebhookSecret,
  },
  paypal: {
    enabled: process.env.PAYPAL_ENABLED === 'true',
    clientId: paypalClientId,
    clientSecret: process.env.PAYPAL_CLIENT_SECRET!,
  },
};

export const stripeClient = new Stripe(stripeSecretKey, {
  apiVersion: '2024-06-20',
});

export const paddleClient = new Paddle({
  token: paddleApiKey,
});

export const paypalOptions = {
  'client-id': paypalClientId,
  currency: 'USD',
  intent: 'capture' as const,
};

export const stripeLoad = loadStripe(stripePublishableKey);

export function getEnabledProviders() {
  return Object.keys(paymentProviders).filter(
    (provider) => paymentProviders[provider as keyof typeof paymentProviders].enabled
  );
}

export default paymentProviders;