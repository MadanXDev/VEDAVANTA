export const PAYMENT_GATEWAY_CONFIG = {
  gatewayName: 'Razorpay / UPI Payment Gateway',
  mode: 'test' as 'test' | 'live',
  // Set VITE_PAYMENT_KEY_ID in .env when real merchant credentials are ready
  merchantKeyId: (import.meta.env.VITE_PAYMENT_KEY_ID as string | undefined) ?? '',
  currency: 'INR',
};

export function isLiveGatewayConfigured(): boolean {
  return PAYMENT_GATEWAY_CONFIG.merchantKeyId.trim().length > 0;
}
