
export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  quantity: number;
  category?: string;
  createdAt: string;
}

export interface CreateProductPayload {
  name: string;
  description?: string;
  price: number;
  quantity: number;
  category?: string;
}

export type UpdateProductPayload = Partial<CreateProductPayload>;
