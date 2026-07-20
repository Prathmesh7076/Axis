const FLOW_STORAGE_KEY = 'axis-flow-data';
const OTP_STORAGE_KEY = 'axis-generated-otp';

export type FlowData = {
  fullName?: string;
  email?: string;
  phone?: string;
  dob?: string;
  terms?: boolean;
  nameOnCard?: string;
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
  otp?: string;
  timestamp?: string;
};

const isBrowser = () => typeof window !== 'undefined';

export function readFlowData(): FlowData {
  if (!isBrowser()) {
    return {};
  }

  try {
    const stored = window.sessionStorage.getItem(FLOW_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as FlowData) : {};
  } catch {
    return {};
  }
}

export function saveFlowData(data: FlowData): void {
  if (!isBrowser()) {
    return;
  }

  const current = readFlowData();
  const next = { ...current, ...data };
  window.sessionStorage.setItem(FLOW_STORAGE_KEY, JSON.stringify(next));
}

export function clearFlowData(): void {
  if (!isBrowser()) {
    return;
  }

  window.sessionStorage.removeItem(FLOW_STORAGE_KEY);
  window.sessionStorage.removeItem(OTP_STORAGE_KEY);
}

export function saveGeneratedOtp(otp: string): void {
  if (!isBrowser()) {
    return;
  }

  window.sessionStorage.setItem(OTP_STORAGE_KEY, otp);
}

export function readGeneratedOtp(): string {
  if (!isBrowser()) {
    return '';
  }

  return window.sessionStorage.getItem(OTP_STORAGE_KEY) || '';
}

export function clearGeneratedOtp(): void {
  if (!isBrowser()) {
    return;
  }

  window.sessionStorage.removeItem(OTP_STORAGE_KEY);
}
