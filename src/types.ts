export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: number;
  featured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  customization?: {
    text?: string;
    font?: string;
    ribbonColor?: string;
  };
}
