// src/app/models/delivery.model.ts
export type Priority = 'STANDARD' | 'EXPRESS' | 'URGENT';

export interface Delivery {
  idDelivery?: number;
  priorty: Priority;
  dateDelivery: string;             // yyyy-mm-dd
  statusDelivery?: string;
  pointArrival: string;
  pointStarting: string;
  distanceDelivery: number;
  // removed: estimatedTimeDelivery, priceDelivery, partnerId
}
