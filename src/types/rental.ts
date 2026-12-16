export type HireRateType = "hourly" | "daily" | "weekly";

export interface TlbMachine {
  id: string;
  name: string;
  model: string;
  description: string;
  bucketCapacity: string;
  digDepth: string;
  operatorIncluded: boolean;
  fuelPolicy: "wet_hire" | "dry_hire";
  rates: Record<HireRateType, number>;
  minimumHours: number;
  deliveryAvailable: boolean;
  imageUrl?: string;
}

export interface TlbBookingRequest {
  machineId: string;
  startDate: string;
  endDate: string;
  rateType: HireRateType;
  siteAddress: string;
  workDescription: string;
}
