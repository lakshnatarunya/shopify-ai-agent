export type Category = {
  id: string;
  name: string;
  description: string | null;
};

export type Product = {
  id: string;
  sku: string;
  name: string;
  description: string | null;
  brand: string | null;
  price: string;
  inventory: number;
  imageUrl: string | null;
  rating: number;
  isActive: boolean;
  categoryId: string;
  category?: {
    id: string;
    name: string;
  } | null;
};
