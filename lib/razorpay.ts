const CHECKOUT_URL = "https://checkout.razorpay.com/v1/checkout.js";

interface RazorpayOptions {
  key: string;
  order_id: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  theme?: { color: string };
  handler: (response: unknown) => void;
  modal?: { ondismiss?: () => void };
}

type RazorpayConstructor = new (options: RazorpayOptions) => {
  open: () => void;
};

declare global {
  interface Window {
    Razorpay?: RazorpayConstructor;
  }
}

let loading: Promise<RazorpayConstructor> | null = null;

/** Loads Razorpay checkout once, only when the user pays with Razorpay. */
export const loadRazorpay = (): Promise<RazorpayConstructor> => {
  if (window.Razorpay) return Promise.resolve(window.Razorpay);

  loading ??= new Promise<RazorpayConstructor>((resolve, reject) => {
    const script = document.createElement("script");

    // Forget a failed load, so the next attempt starts again.
    const fail = () => {
      loading = null;
      script.remove();
      reject(new Error("Razorpay checkout could not be loaded"));
    };

    script.src = CHECKOUT_URL;
    script.async = true;
    script.onload = () => (window.Razorpay ? resolve(window.Razorpay) : fail());
    script.onerror = fail;
    document.body.appendChild(script);
  });

  return loading;
};
