export type RequestFields = {
  name: string;
  phone: string;
  device: string;
  brand: string;
  model: string;
  city: string;
  visitTime: string;
  problem: string;
};

export type RequestState = {
  values?: RequestFields;
  error?: string;
  code?: string;
  whatsapp?: string;
};

export type TrackingRecord = { code: string; device: string; createdAt: string };
export type TrackingState = { code?: string; error?: string; record?: TrackingRecord; missing?: boolean };
