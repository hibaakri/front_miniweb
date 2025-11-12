export interface Package {
  idPackage: number;
  weight: number | null;
  dimension: string;  // ✅ Supprime "null", dimension doit être une string
  description: string;
  deliv: { idDelivery: number | null  };
}

  